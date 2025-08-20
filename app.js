const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
  const portfolioData = {
    nome: "Daniely Vasconcelos",
    especialidade: "Desenvolvedora Back-end",
    slogan: "Transformando ideias em código e criando experiências digitais incríveis.",
    fotoUrl: "/img/dani.jpeg",
    
    sobreMim: "Olá! Meu nome é Daniely e sou uma desenvolvedora com foco em back-end. Minha jornada no desenvolvimento começou com a formação Técnica em Informática para Internet no IFAL, seguida pela graduação em Sistemas para Internet na Uncisal. Atualmente busco uma oportunidade de estágio na área de desenvolvimento/programação.",
    hardSkills: {
        linguagens: ["Java", "Javascript", "Typescript", "PHP"],
        backend: ["Node.js", "Express.js", "API", "Docker", "GraphiQL", "Spring Framework"],
        frontend: ["HTML", "CSS", "Javascript", "React", "WordPress", "Vite", "Tailwind CSS"],
        bancoDados: ["MySQL"],
        versionamento: ["GitHub", "GitFlow"],
        testes: ["Cypress", "Jest"]
    },
    softSkills: ["Resolução de Problemas", "Trabalho em Equipe", "Comunicação Efetiva"],
    
    experiencias: [
      {
        titulo: "Monitora Bolsista PET Saúde I&SD",
        periodo: "Agosto de 2025 - Atual",
        tipo: "Híbrido",
        descricao: "Aprimoramento da integração entre o ensino, os serviços de saúde e a comunidade, com foco na transformação digital do SUS."
      },
      {
        titulo: "Desenvolvedora de Front-end Voluntária",
        periodo: "Maio de 2025 - Atual",
        tipo: "Remoto",
        descricao: "Desenvolvi aplicações front-end, incluindo To-Do List, E-commerce e API. Atuei em todo o ciclo de desenvolvimento: prototipagem no Figma, implementação e execução de testes. Utilizei Git e GitHub com Gitflow e boas práticas de versionamento."
      },
      {
        titulo: "Gerente de Mídias Sociais e Fotógrafa Comercial",
        periodo: "Out de 2022 - Jun de 2025",
        tipo: "Presencial",
        descricao: "Responsável por gerenciar e otimizar perfis de redes sociais dos clientes e realizar fotografia de produtos e eventos. Criação de conteúdo estratégico e relacionamento com o público."
      }
    ],

    projetos: [
        {
            titulo: "Aplicação E-commerce",
            descricao: "Uma aplicação de e-commerce completa, com front-end e back-end. Permite que o usuário navegue por produtos, adicione ao carrinho e finalize a compra.",
            tecnologias: ["React", "Node.js", "Express.js", "MongoDB"],
            liveUrl: "#",
            githubUrl: "https://github.com/danielyvasconcelos"
        },
        {
            titulo: "API de Filmes",
            descricao: "Uma API RESTful para gerenciar informações de filmes. Permite operações de CRUD (Criar, Ler, Atualizar, Deletar) para filmes, atores e diretores.",
            tecnologias: ["Node.js", "Express.js", "REST API", "PostgreSQL"],
            liveUrl: "#",
            githubUrl: "https://github.com/danielyvasconcelos"
        },
        {
            titulo: "To-Do List Avançado",
            descricao: "Uma aplicação de lista de tarefas com funcionalidades avançadas como autenticação de usuário, categorias e prazos. Desenvolvida para ser responsiva e intuitiva.",
            tecnologias: ["HTML", "CSS", "JavaScript"],
            liveUrl: "#",
            githubUrl: "https://github.com/danielyvasconcelos"
        },
        {
            titulo: "Calculadora Científica Web",
            descricao: "Uma calculadora completa com operações científicas e um design moderno. Desenvolvida com foco em usabilidade e desempenho.",
            tecnologias: ["HTML", "CSS", "JavaScript"],
            liveUrl: "#",
            githubUrl: "https://github.com/danielyvasconcelos"
        },
        {
            titulo: "Blog Pessoal",
            descricao: "Um blog pessoal para compartilhar meus aprendizados e projetos. A plataforma conta com um sistema de autenticação e um editor de posts.",
            tecnologias: ["React", "Strapi", "SASS"],
            liveUrl: "#",
            githubUrl: "https://github.com/danielyvasconcelos"
        },
        {
            titulo: "Sistema de Gerenciamento de Biblioteca",
            descricao: "Um sistema para gerenciar o acervo de uma biblioteca, incluindo cadastro de livros, empréstimos e devoluções. Construído com Spring Framework para o back-end.",
            tecnologias: ["Java", "Spring Framework", "MySQL"],
            liveUrl: "#",
            githubUrl: "https://github.com/danielyvasconcelos"
        }
    ]
  };
  res.render('index', { data: portfolioData });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});