import { ExternalLink } from 'lucide-react';
import './Projects.css';

const projectsData = [
    {
        id: 1,
        title: 'Restaurant Website',
        category: 'Web Development',
        description: 'Modern restaurant UI with menu and responsive design',
        link: 'https://restaurant-web-kohl-kappa.vercel.app/',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 2,
        title: 'Hospital Website',
        category: 'Web Development',
        description: 'Clean and professional clinic website with appointment UI',
        link: 'https://hospital-web-rosy.vercel.app/',
        image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 3,
        title: 'Astrology Website',
        category: 'Web Development',
        description: 'Tamil astrology (jothidam) website with premium design',
        link: 'https://astrology-web-one.vercel.app/',
        image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 4,
        title: 'Real Estate Website',
        category: 'Web Development',
        description: 'Property listing website with modern UI',
        link: 'https://real-estate-web-red-six.vercel.app/',
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 5,
        title: 'Gym Website',
        category: 'Web Development',
        description: 'Fitness website with bold and modern layout',
        link: 'https://gym-web-kappa-rosy.vercel.app/',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section padding-top-lg">
            <div className="container">
                <div className="text-center animate-fade-in">
                    <h1 className="section-title">
                        Featured <span>Projects</span>
                    </h1>
                    <p className="services-subtitle">
                        A curated selection of our best work across web development, design, and branding.
                    </p>
                </div>

                <div className="projects-grid animate-fade-in delay-200">
                    {projectsData.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className="project-image-wrapper">
                                <div className="project-overlay">
                                    <a 
                                        href={project.link} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="live-demo-btn"
                                    >
                                        <ExternalLink size={18} />
                                        Live Demo
                                    </a>
                                </div>
                                <img src={project.image} alt={project.title} className="project-image" loading="lazy" />
                            </div>
                            <div className="project-content">
                                <span className="project-category">{project.category}</span>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
