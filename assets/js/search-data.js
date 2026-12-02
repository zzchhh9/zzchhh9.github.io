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
  },{id: "nav-projects",
          title: "projects",
          description: "Research projects and industry experience in robotics and AI.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "news-best-robotic-project-prize-at-imperial-college",
          title: 'Best Robotic Project Prize at Imperial College',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/best_project_award/";
            },},{id: "projects-campus-tour-robot",
          title: 'Campus Tour Robot',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/campus_tour_robot/";
            },},{id: "projects-adaptive-navigation-controller-with-td3",
          title: 'Adaptive Navigation Controller with TD3',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/adaptive_navigation/";
            },},{id: "projects-bigym-2-0",
          title: 'BiGym 2.0',
          description: "A humanoid household manipulation benchmark on the Unitree G1, with 20 tasks and 60 human VR demonstrations per task, scoring learned policies and coding agents on the same hidden seeds. Under review.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/bigym2/";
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
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%7A%65%63%68%65%6E%67.%7A%68%75%32%33@%69%6D%70%65%72%69%61%6C.%61%63.%75%6B", "_blank");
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
