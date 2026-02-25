import { Link } from 'react-router-dom';
import { indexData } from '../utils/loadProjects';
import '../styles/Home.css';

export function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Архив Технических заданий</h1>
      
      <div className="home-grid">
        {indexData.map((project) => (
          <Link 
            key={project.id} 
            to={`/tz/${project.id}`}
            className="home-link"
          >
            <div className="home-item">
              <div className="home-thumbnail">
                <img src={project.thumbnail} alt={project.title} />
              </div>
              <span className="home-project-title">
                {project.title}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
