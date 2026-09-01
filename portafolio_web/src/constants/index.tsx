import {
	FaGithub,
	FaInstagram,
	FaLinkedin,
	FaRegBookmark,
	FaRegUser,
} from 'react-icons/fa';

import { IoGridOutline } from 'react-icons/io5';
import type { Project } from '../types';
import { FaGraduationCap } from 'react-icons/fa';

export const personalInfo = {
	name: 'Cristian Eduardo Chamo Morales',
	age: 21,
	location: 'Sansare, El Progreso, Guatemala',
	occupation: 'Estudiante de Ingeniería en Sistemas y Desarrollador Full-Stack',
	overview:
		'Soy un estudiante de Ingeniería de Sistemas, cursando el octavo semestre y el cuarto año de mi carrera. Durante mis estudios he desarrollado una sólida base en áreas clave como programación, bases de datos, diseño web, entre otras. He trabajado en proyectos individuales y en equipo que me han permitido aplicar estos conocimientos de manera efectiva y resolver problemas complejo Me interesa seguir aprendiendo y seguir mejorando mis habilidades en desarrollo. Estoy explorando tecnologías clave y lenguajes como C#, TypeScritp, SQL, Java, etc. Y frameworks populares como .NET, React, etc.',
	socialLinks: [
		{
			id: 1,
			name: 'GitHub Universitario',
			url: 'https://github.com/cchamom',
			icon: <FaGithub size={26} />,
		},
		{
			id: 2,
			name: 'LinkedIn',
			url: 'https://www.linkedin.com/in/cristian-chamo-0403a9376?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
			icon: <FaLinkedin size={26} />,
		},
		{
			id: 3,
			name: 'Instagram',
			url: 'https://www.instagram.com/c_chamo.m?igsi=MTlkd2J5MG9kdTg0bw%3D%3D&utm_source=qr',
			icon: <FaInstagram size={26} />,
		},
		{
			id: 4,
			name: 'GitHub Personal',
			url: 'https://github.com/CrischCode?tab=overview&from=2026-08-01&to=2026-08-31',
			icon: <FaGithub size={26} />,
		}
	],
	contactEmail: 'cristianchamo0606@gmail.com',
	phoneNumber: '+5025014-8850',
	photoSrc: '/yo.jpg',
};

export const tabs = [
	{ 
		id: 1,
		name: 'Proyectos',
		icon: IoGridOutline,
	},
	{
		id: 2,
		name: 'Experiencia',
		icon: FaRegBookmark,
	},
	{
		id: 3,
		name: 'Habilidades',
		icon: FaRegUser,
	},
	{
		id: 4,
		name: 'Eduacion',
		icon: FaGraduationCap,
	}
];

export const projects: Project[] = [
	{
		id: 1,
		name: 'Portafolio Personal',
		description:
			'Mi sitio web personal donde muestro mis proyectos, habilidades y enlaces a redes profesionales.',
		technologies: [
			'React',
			'TypeScript',
			'HTML',
			'CSS',
			'JS'
		],
		projectUrl: 'https://mi-portafolio-12.netlify.app/',
		githubUrl: 'https://github.com/CrischCode/portafolio-personal',
		imageSrc: '/portafolio.png',
	},
	{
		id: 2,
		name: 'HidenValley',
		description:
			'Sistema de reservacion de cabañas diseñado para un turicentro. Fue un proyecto universitario desarrollado por un grupo de alumnos para este turucentro por parte de un curso universitario. Diseñado usando una arquitectura basada en capas y microservicios',
		technologies: [
			'C#',
			'.NET',
			'PostgreSQL',
			'BLAZOR',
			'JS',
			'HTML',
			'CSS',
			'Docker',
			'API RESTFUL'
		],
		projectUrl: '',
		githubUrl: 'https://github.com/lcarranzag2-ui/ProyectoAnalisisdeSistemas',
		imageSrc: '/HiddenValley.png',
	},
	{
		id: 3,
		name: 'E-Commerce KC-Smart',
		description:
			'Proyecto universitario realizado por cuatro estudiantes de Ingeniería en Sistemas. Se trata de un E-Commerce y manejo de inventarios usando roles y autentificacio para una bodega usando una API RESTful.',
		technologies: [
			'C#',
			'.NET',
			'BLAZOR',
			'JS',
			'DOCKER',
			'MySQL',
			'Kafka',
			'Firebase (Firestore, Auth)'
		],
		projectUrl: '',
		githubUrl: 'https://github.com/keilylopez22/ProyectoFinalPrograIII',
		imageSrc: '/kcmart.jpg',
	},
	{
		id: 4,
		name: 'ARSAN-F',
		description:
			'ARSAN-F es un sistema web desarrollado como proyecto universitario para administrar residenciales. Utiliza SQL Server para manejar la base de datos, con procedimientos almacenados (SP) para las operaciones principales. Está construido con .NET con arquitectura MVC, usando vistas .chtml, lo que permite una interfaz web organizada y funcional.',
		technologies: [
			'C#',
			'.NET',
			'SQL Server',
			'BLAZOR',
			'JS',
			'HTML',
			'CSS'
		],
		projectUrl: '',
		githubUrl: 'https://github.com/keilylopez22/Proyecto-Base-de-datos',
		imageSrc: '/ASAN-F.jpg',
	},
	/* {
		id: 5,
		name: '',
		description:
			'Brain Box es una aplicación web sencilla y moderna para crear, editar y eliminar notas rápidamente. Las notas se guardan localmente en el navegador, permitiendo mantener ideas y recordatorios organizados sin necesidad de registro ni conexión a internet.',
		technologies: [
			'HTML',
			'CSS',
			'JS'
		],
		projectUrl: '',
		githubUrl: '',
		imageSrc: '/project_5.png',
	}, */
	{
		id: 5,
		name: 'Brain Box',
		description:
			'Brain Box es una aplicación web sencilla y moderna para crear, editar y eliminar notas rápidamente. Las notas se guardan localmente en el navegador, permitiendo mantener ideas y recordatorios organizados sin necesidad de registro ni conexión ainternet.',
		technologies: [
			'HTML',
			'CSS',
			'JS'
		],
		projectUrl: 'https://brain-box-app.netlify.app/',
		githubUrl: 'https://github.com/CrischCode/Brain-Box',
		imageSrc: '/BranBox.jpeg',
	},
];

export const experience = [
	{
		id: 1,
		position: 'Tecnico Electricista domiciliar',
		timeRange: 'Mayo 2026 – Actualidad',
		companyName: 'Independiente',
		companyLocation: 'Sansare, El Progreso, Guatemala',
		description:
			'Colocar cableado, tomacorrientes, interruptores, lámparas y tableros de distribución.',
		technologiesUsed: [
		],
	},
/* 	{
		id: 2,
		position: 'Full-Stack Freelance',
		timeRange: 'Junio 2026 – Actualidad',
		companyName: 'Varios clientes startup',
		companyLocation: 'Remoto',
		description:
			'Entregué 5 proyectos: e-commerce, dashboards y Landing Page',
		technologiesUsed: [
			'C#', 
			'.NET', 
			'REACT',
			'JavaScripy',
			'HTML',
			'CSS',
			'TypeScript',
			'SQL', 
			'API Rest',
			'PostgresSQL',
			'SQL Server',
			'Docker',
			'GitHub'
		],
	},
 */	/* {
		id: 3,
		position: 'Instructor React & GSAP',
		timeRange: '2018 – 2020',
		companyName: 'CodeCamp Japón',
		companyLocation: 'Online',
		description:
			'Diseñé y dicté cursos de animaciones avanzadas con GSAP en React, usando miniaturas al estilo Golden Boy con chalecos de aprendizaje.',
		technologiesUsed: ['React', 'GSAP', 'Tailwind CSS', 'Figma'],
	}, */
];

export const education = [
    {
        id: 1,
        period: '2021 – 2022',
        degree: 'Bachillerato en Ciencias y Letras con orientación en Computacion',
        institution: 'Colegio Liceo Sansare, Sansare, El Progreso, Guatemala',
        description: 'Formación académica en ciencias y letras con un enfoque en computación, mantenimiento de computadoras y conceptos de redes basicas',
    },
	{
		id: 2,
		period: '2023 – Actualidad (Cursando 8.° semestre)',
        degree: 'Ingeniería en Sistemas de Información y Ciencias de la Computación',
        institution: 'Universidad Mariano Gálvez de Guatemala',
        description: 'Formación enfocada en el desarrollo de software, arquitectura de sistemas, bases de datos avanzadas, redes y gestión de proyectos tecnológicos.',
	},
	{
		id: 3,
		period: '2026',
        degree: 'Fundamentos de Redes y Seguridad Informática',
        institution: 'INTECAP, Guatemala y Cisco Networking Academy',
        description: 'Curso especializado en fundamentos de redes y seguridad informática, abarcando conceptos de protocolos, configuración de dispositivos de red y medidas de protección contra amenazas cibernéticas.',
	}
];

export const skills = [
    {
        id: 1,
		iconClass: 'devicon-react-plain colored',
        technologyName: 'React',
        level: 'Basico',
        context: 'Frontend',
        bgColor: '#E1F5FE',
        borderColor: '#81D4FA',
    },
    {
        id: 2,
        iconClass: 'devicon-tailwindcss-original colored',
        technologyName: 'Tailwind CSS',
        level: 'Basico',
        context: 'UI/UX',
        bgColor: '#E0F7FA',
        borderColor: '#80DEEA',
    },
    {
		id: 7,
        iconClass: 'devicon-csharp-plain colored',
        technologyName: 'C#',
        level: 'Intermedio',
        context: 'Language',
        bgColor: '#E8F5E8',
        borderColor: '#A5D6A7',
    },
    {
        id: 4,
        iconClass: 'devicon-javascript-plain colored',
        technologyName: 'JavaScript',
        level: 'Intermedio',
        context: 'Language',
        bgColor: '#FFFDE7',
        borderColor: '#FFF176',
    },
    {
        id: 5,
        iconClass: 'devicon-python-plain colored',
        technologyName: 'Python',
        level: 'Intermedio',
        context: 'Language',
        bgColor: '#fdf8e3',
        borderColor: '#90CAF9',
    },
    {
        id: 6,
        iconClass: 'devicon-java-plain colored',
        technologyName: 'Java',
        level: 'Basico',
        context: 'Language',
        bgColor: '#FBE9E7',
        borderColor: '#FFAB91',
    },
    {
        id: 3,
        iconClass: 'devicon-typescript-plain colored',
        technologyName: 'TypeScript',
        level: 'Basico',
        context: 'Language',
        bgColor: '#E3F2FD',
        borderColor: '#90CAF9',
    },
    {
        id: 8,
        iconClass: 'devicon-dot-net-plain colored',
        technologyName: '.NET',
        level: 'Intermedio',
        context: 'Framework',
        bgColor: '#EDE7F6',
        borderColor: '#D1C4E9',
    },
    {
        id: 9,
        iconClass: 'devicon-html5-plain colored',
        technologyName: 'HTML',
        level: 'Intermedio',
        context: 'Frontend',
        bgColor: '#FBE9E7',
        borderColor: '#FFAB91',
    },
    {
        id: 10,
        iconClass: 'devicon-css3-plain colored',
        technologyName: 'CSS',
        level: 'Intermedio',
        context: 'Frontend',
        bgColor: '#E3F2FD',
        borderColor: '#90CAF9',
    },
    {
        id: 11,
        iconClass: 'devicon-microsoftsqlserver-plain colored',
        technologyName: 'SQL Server',
        level: 'Intermedio',
        context: 'Database',
        bgColor: '#ECEFF1',
        borderColor: '#CFD8DC',
    },
    {
        id: 12,
        iconClass: 'devicon-mysql-original colored',
        technologyName: 'MySQL',
        level: 'Intermedio',
        context: 'Database',
        bgColor: '#E0F7FA',
        borderColor: '#80DEEA',
    },
    {
        id: 13,
        iconClass: 'devicon-postgresql-plain colored',
        technologyName: 'PostgreSQL',
        level: 'Intermedio',
        context: 'Database',
        bgColor: '#E3F2FD',
        borderColor: '#90CAF9',
    },
    {
        id: 14,
        iconClass: 'devicon-azuresqldatabase-plain colored',
        technologyName: 'SQL',
        level: 'Intermedio',
        context: 'Database',
        bgColor: '#E8F5E8',
        borderColor: '#A5D6A7',
    },
    // {
    //     id: 15,
    //     iconClass: 'devicon-graphql-plain colored',
    //     technologyName: 'GraphQL',
    //     level: 'Intermedio',
    //     context: 'API',
    //     bgColor: '#FCE4EC',
    //     borderColor: '#F8BBD9',
    // },
    {
        id: 16,
        iconClass: 'devicon-docker-plain colored',
        technologyName: 'Docker',
        level: 'Intermedio',
        context: 'DevOps',
        bgColor: '#E3F2FD',
        borderColor: '#90CAF9',
    },
    {
        id: 17,
        iconClass: 'devicon-firebase-plain colored',
        technologyName: 'Firebase',
        level: 'Intermedio',
        context: 'Backend',
        bgColor: '#FFF8E1',
        borderColor: '#FFD54F',
    },
    {
        id: 18,
        iconClass: 'devicon-git-plain colored',
        technologyName: 'Git',
        level: 'Intermedio',
        context: 'DevOps',
        bgColor: '#FBE9E7',
        borderColor: '#FFAB91',
    },
    {
        id: 19,
        iconClass: 'devicon-github-original colored',
        technologyName: 'GitHub',
        level: 'Intermedio',
        context: 'DevOps',
        bgColor: '#ECEFF1',
        borderColor: '#B0BEC5',
    },
    {
        id: 20,
        iconClass: 'devicon-vscode-plain colored',
        technologyName: 'VS Code',
        level: 'Avanzado',
        context: 'Tools',
        bgColor: '#E1F5FE',
        borderColor: '#81D4FA',
    },
    {
        id: 21,
        iconClass: 'devicon-visualstudio-plain colored',
        technologyName: 'Visual Studio',
        level: 'Intermedio',
        context: 'Tools',
        bgColor: '#EDE7F6',
        borderColor: '#D1C4E9',
    },
    {
        id: 22,
        iconClass: 'devicon-intellij-plain colored',
        technologyName: 'IntelliJ IDEA',
        level: 'Intermedio',
        context: 'Tools',
        bgColor: '#FCE4EC',
        borderColor: '#F8BBD9',
    },
];