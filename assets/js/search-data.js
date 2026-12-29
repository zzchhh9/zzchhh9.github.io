// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Robot learning, humanoid manipulation and safe human-robot interaction.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects and industry experience in robotics and AI.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Curriculum vitae.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-best-robotic-project-prize-at-imperial-college",
          title: 'Best Robotic Project Prize at Imperial College',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/best_project_award/";
            },},{id: "news-released-bigym-2-0-arxiv-a-20-task-humanoid-household-manipulation-benchmark-on-the-unitree-g1",
          title: 'Released BiGym 2.0 (arXiv), a 20-task humanoid household manipulation benchmark on the Unitree...',
          description: "",
          section: "News",},{id: "news-our-swirl-team-won-the-ai-engine-reality-check-robotics-hackathon-in-london",
          title: 'Our SWIRL team won the AI Engine “Reality Check” Robotics Hackathon in London....',
          description: "",
          section: "News",},{id: "news-factored-q-chunking-accepted-at-iclr-2027",
          title: 'Factored Q-Chunking accepted at ICLR 2027.',
          description: "",
          section: "News",},{id: "projects-adaptive-navigation-controller-with-td3",
          title: 'Adaptive Navigation Controller with TD3',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/adaptive_navigation/";
            },},{id: "projects-bigym-2-0",
          title: 'BiGym 2.0',
          description: "BiGym 2.0 is a benchmark of 20 household tasks on a simulated Unitree G1, with 1,200 human VR demonstrations. It compares learned policies with programs written by coding agents.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/bigym2/";
            },},{id: "projects-campus-tour-robot",
          title: 'Campus Tour Robot',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/campus_tour_robot/";
            },},{id: "projects-factored-q-chunking",
          title: 'Factored Q-Chunking',
          description: "A robot can keep its arm moving while its fingers adjust. FQC learns to score each part of the plan up to its next decision.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fqc/";
            },},{id: "projects-genlocov2",
          title: 'GenlocoV2',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/genlocov2/";
            },},{id: "projects-lwlab",
          title: 'Lwlab',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lwlab_simulation/";
            },},{id: "projects-safeyield",
          title: 'SafeYield',
          description: "When someone steps into its workspace, the robot moves aside and then resumes its task without starting over.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/safeyield/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%7A%65%63%68%65%6E%67.%7A%68%75@%6F%75%74%6C%6F%6F%6B.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/zzchhh9", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/zecheng-zhu-a38260246", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=ZWh_f0EAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
