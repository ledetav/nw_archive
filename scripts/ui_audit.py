"""
Модуль автоматического визуального и DOM-аудита проекта NW Archive.

Назначение:
    Запускает headless-браузер Chromium через Playwright, обходит страницы
    архива в десктопном (1440x900) и мобильном (390x844) разрешениях,
    фиксирует ошибки консоли и сетевых запросов, проверяет горизонтальное
    переполнение и битые изображения, а также сохраняет PNG-скриншоты
    и сводный отчет для анализа в GitHub Actions и через GitHub MCP.

Связи с системой:
    Вызывается из workflow `.github/workflows/agent-verify.yml` после сборки
    и запуска `vite preview`. Результаты записываются в папку `audit_out/`
    и публикуются в техническую ветку `ci-reports` (`latest/`).
"""

import argparse
import json
import os
from pathlib import Path
from typing import Any
from playwright.sync_api import Page, sync_playwright

# Целевые разрешения экрана для проверки десктопной и мобильной адаптивности
VIEWPORTS: dict[str, dict[str, int]] = {
    "desktop": {"width": 1440, "height": 900},
    "mobile": {"width": 390, "height": 844},
}

# Ключевые маршруты приложения NW Archive для визуального обхода
ROUTES: list[tuple[str, str]] = [
    ("home", "/"),
]


def audit_page(
    page: Page,
    base_url: str,
    slug: str,
    route: str,
    vp_name: str,
    vp_size: dict[str, int],
    out_dir: Path,
) -> dict[str, Any]:
    """
    Выполняет визуальную и техническую проверку одного маршрута в заданном разрешении.

    Args:
        page: Активный экземпляр страницы Playwright.
        base_url: Базовый адрес запущенного фронтенд-сервера.
        slug: Короткий идентификатор маршрута для имени файла скриншота.
        route: Относительный путь страницы (например, "/").
        vp_name: Название профиля разрешения ("desktop" или "mobile").
        vp_size: Словарь с ключами `width` и `height` в пикселях.
        out_dir: Директория для сохранения PNG-скриншотов.

    Returns:
        Словарь с результатами проверки: ошибки консоли и сети,
        метрики DOM-проверок и имя сохраненного файла скриншота.
    """
    console_errors: list[str] = []
    page_errors: list[str] = []
    failed_requests: list[str] = []

    # Перехватываем ошибки console.error, необработанные исключения JS и HTTP 4xx/5xx
    page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
    page.on("pageerror", lambda err: page_errors.append(str(err)))
    page.on(
        "response",
        lambda res: failed_requests.append(f"{res.status} {res.url}")
        if res.status >= 400 and "favicon" not in res.url
        else None,
    )

    page.set_viewport_size(vp_size)
    target_url = f"{base_url.rstrip('/')}{route}"
    page.goto(target_url, wait_until="networkidle", timeout=30000)

    # Пауза для завершения стартовых анимаций и загрузки шрифтов
    page.wait_for_timeout(800)

    # Проверяем в DOM наличие горизонтального скролла и незагруженных изображений
    dom_checks: dict[str, Any] = page.evaluate(
        """() => {
            const doc = document.documentElement;
            const hasHorizontalOverflow = doc.scrollWidth > doc.clientWidth;
            const brokenImages = Array.from(document.images)
                .filter(img => !img.complete || img.naturalWidth === 0)
                .map(img => img.src || img.alt || 'unnamed-img');
            return {
                hasHorizontalOverflow,
                scrollWidth: doc.scrollWidth,
                clientWidth: doc.clientWidth,
                brokenImagesCount: brokenImages.length,
                brokenImages
            };
        }"""
    )

    screenshot_name = f"{vp_name}_{slug}.png"
    page.screenshot(path=str(out_dir / screenshot_name), full_page=True)

    return {
        "route": route,
        "viewport": vp_name,
        "screenshot": screenshot_name,
        "console_errors": console_errors,
        "page_errors": page_errors,
        "failed_requests": failed_requests,
        "dom_checks": dom_checks,
    }


def build_markdown_summary(results: list[dict[str, Any]]) -> str:
    """
    Формирует человекочитаемую Markdown-сводку по результатам визуального аудита.

    Args:
        results: Список словарей с результатами проверок по всем страницам.

    Returns:
        Отформатированный Markdown-текст для `ci-summary.md` и комментария в PR.
    """
    lines: list[str] = ["# Отчет UI-аудита и сборки (NW Archive)\n"]

    for item in results:
        total_errors = (
            len(item["console_errors"])
            + len(item["page_errors"])
            + len(item["failed_requests"])
        )
        overflow = item["dom_checks"]["hasHorizontalOverflow"]
        broken_imgs = item["dom_checks"]["brokenImagesCount"]
        status_label = "OK" if (total_errors == 0 and not overflow and broken_imgs == 0) else "WARN"

        lines.append(
            f"## [{status_label}] `{item['route']}` ({item['viewport']}) — скриншот: `{item['screenshot']}`"
        )
        lines.append(
            f"- Горизонтальный скролл: **{'ДА' if overflow else 'нет'}** "
            f"({item['dom_checks']['scrollWidth']}px / {item['dom_checks']['clientWidth']}px)"
        )
        lines.append(f"- Битые изображения: **{broken_imgs}**")
        lines.append(
            f"- Ошибки JS / консоли: **{len(item['console_errors']) + len(item['page_errors'])}**"
        )
        lines.append(f"- Ошибки сети (4xx/5xx): **{len(item['failed_requests'])}**\n")

        # Выводим подробный список ошибок при их наличии
        if item["console_errors"] or item["page_errors"] or item["failed_requests"]:
            lines.append("**Детали ошибок:**")
            for err in item["console_errors"] + item["page_errors"] + item["failed_requests"]:
                lines.append(f"- `{err}`")
            lines.append("")

    return "\n".join(lines)


def main() -> None:
    """
    Точка входа CLI-скрипта визуального аудита NW Archive.

    Считывает `--url` (или `AUDIT_BASE_URL`) и `--out-dir`, обходит все маршруты
    в десктопном и мобильном разрешениях, сохраняет `ui-report.json` и `ci-summary.md`.
    """
    parser = argparse.ArgumentParser(description="Playwright UI Audit для NW Archive")
    parser.add_argument(
        "--url",
        default=os.environ.get("AUDIT_BASE_URL", ""),
        help="Базовый адрес стенда (или переменная окружения AUDIT_BASE_URL)",
    )
    parser.add_argument("--out-dir", default="audit_out", help="Папка для отчетов и скриншотов")
    args = parser.parse_args()

    if not args.url:
        raise ValueError("Не указан адрес стенда: передайте --url или задайте AUDIT_BASE_URL")

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    results: list[dict[str, Any]] = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        for vp_name, vp_size in VIEWPORTS.items():
            context = browser.new_context()
            page = context.new_page()
            for slug, route in ROUTES:
                audit_result = audit_page(page, args.url, slug, route, vp_name, vp_size, out_dir)
                results.append(audit_result)
            context.close()
        browser.close()

    (out_dir / "ui-report.json").write_text(
        json.dumps(results, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    (out_dir / "ci-summary.md").write_text(
        build_markdown_summary(results),
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
