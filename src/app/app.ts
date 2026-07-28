import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  signal,
  Inject,
  PLATFORM_ID
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { isPlatformBrowser, NgStyle } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { Menubar } from "primeng/menubar";
import { MenuItem } from "primeng/api";
import { CardModule } from "primeng/card";
import { ButtonModule } from "primeng/button";
import { FieldsetModule } from "primeng/fieldset";
import { AvatarModule } from "primeng/avatar";
import { PrimeIcons } from "primeng/api";
import { CarouselModule } from 'primeng/carousel';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from "@angular/forms";
import { InputTextModule } from "primeng/inputtext";
import { FloatLabelModule } from "primeng/floatlabel";
import emailjs from "emailjs-com";
import { emailConfig } from "./email.config";

export interface Tile {
  color: string;
  cols: number;
  rows: number;
  text: string;
}

@Component({
  selector: "app-root",
  templateUrl: "./app.html",
  styleUrl: "./app.css",
  imports: [
    MatCardModule,
    MatSnackBarModule,
    CommonModule,
    Menubar,
    CardModule,
    ButtonModule,
    FieldsetModule,
    AvatarModule,
    ReactiveFormsModule,
    InputTextModule,
    FloatLabelModule,
    CarouselModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  isBrowser: boolean;
  items: MenuItem[] = [];
  contactForm!: FormGroup;
  imageProfile = "assets/j.png";
  

  constructor(
    private snackBar: MatSnackBar,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    this.items = [
      {
        label: "About Me",
        icon: "pi pi-user",
        command: () => this.scrollToSection("aboutme"),
      },
      {
        label: "Projects",
        icon: "pi pi-briefcase",
        command: () => this.scrollToSection("projects"),
      },
      {
        label: "Work Experience",
        icon: "pi pi-id-card",
        command: () => this.scrollToSection("workexperience"),
      },
      {
        label: "Technical Skills",
        icon: "pi pi-star",
        command: () => this.scrollToSection("technicalskills"),
      },
      {
        label: "Contact Me",
        icon: "pi pi-envelope",
        command: () => this.scrollToSection("contactme"),
      },
    ];

    this.contactForm = new FormGroup({
      email: new FormControl("", [Validators.required, Validators.email]),
      message: new FormControl("", Validators.required),
    });
    if (this.isBrowser) {
      setTimeout(() => {
        this.scrollToSection("aboutme");
      }, 300);
    }
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  phoneNumber = signal("+94754019752");
  linkedinUrl = signal("https://www.linkedin.com/in/janani-thavarajah-52987a1b2");
  githubUrl = signal("https://github.com/Jaanulittleluv");
  cvUrl = signal("https://drive.google.com/file/d/10i8998oqLNCjRJSSDh6Cg97COdfx4EbW/view?usp=sharing");


  projectsection:{
    title: string;
    tech: string;
    description: string;
    url: string;
  }[] = [
    {
      title: "AI Companion App",
      tech: "JavaScript",
      description: "AI Companion is a real-time chat app built with Tailwind CSS and Express. Powered by OpenRouter API, it streams responses with Markdown formatting. It uses MongoDB for data storage. Features include one-click copy to clipboard, and to clear chat easily.",
      url: "https://github.com/Jaanulittleluv/AICompanionApp"
    },
    {
      title: "HearCall",
      tech: "TypeScript",
      description: "HearCall is an Angular application providing real-time, live captioning of spoken audio using the browser's native Web Speech API. Key feature is the ability to download the full transcript as a PDF.",
      url: "https://github.com/Jaanulittleluv/HearCall"
    },
    {
      title: "FormApp",
      tech: "JavaScript",
      description: "This is a simple Form web application that add users, edit users and delete the users (CRUD). This web Application is created using MERN stack (MongoDB, Express.js (implied via Node.js/API), React JS, Node.js) and POSTMAN.",
      url: "https://github.com/Jaanulittleluv/FormApp-NodeJS-"
    },
    {
      title: "Bookrates",
      tech: "Python",
      description: "A simple Python project scrapes a list of top books from Goodreads website and saves them to a text file. It uses Selenium to handle dynamic web content and BeautifulSoup for parsing the HTML.",
      url: "https://github.com/Jaanulittleluv/BookRates"
    },
    {
      title: "Book App",
      tech: "Angular",
      description: "A dynamic and user-centric book search application developed using Angular, TypeScript, and CSS, integrating the Google Books API to seamlessly retrieve and display detailed information based on user queries.",
      url: "https://github.com/Jaanulittleluv/BookApp"
    },
    {
      title: "Cypress",
      tech: "Python",
      description: "A portfolio application tested using Cypress to verify that all URLs and navigation paths function correctly. The tests ensure each page loads successfully, and screenshots are captured to document the test results.",
      url: "https://github.com/Jaanulittleluv/Cypress"
    },
    {
      title: "Selenium",
      tech: "Python",
      description: "A simple Selenium testing project designed to automate and validate key user flows on a sample e-commerce website, including sign-in, login, navigation to the home page, adding products to the cart, and completing a purchase process.",
      url: "https://github.com/Jaanulittleluv/Selenium"
    },
    {
      title: "Springbooot Project",
      tech: "Springboot",
      description: "A Spring Boot project demonstrating core RESTful API operations such as GET, POST, and PUT. Integrated with MySQL for data management and tested using Postman to validate endpoint functionality.",
      url: "https://github.com/Jaanulittleluv/SpringBoot"
    },
    {
      title: "SQL Data Management",
      tech: "MySQL",
      description: "This is a SQL paroject, where web application is required to save its data to the database system. I created this webpage using php with HTML, Bootstrap and SQL.",
      url: "https://github.com/Jaanulittleluv/sql-employee-data-management"
    },
    {
      title: "Bear Jump",
      tech: "JavaScript",
      description: "A mini-game developed using JavaScript, HTML, and CSS, featuring a bear character that jumps over obstacles appearing in its path, showcasing interactive gameplay.",
      url: "https://github.com/Jaanulittleluv/Bear-Jump"
    }];

    skillGroups = [
    { 
      title: 'FrontEnd Development', 
      isOpen: false,
      skills: [
        { name: 'Angular', icon: 'https://www.svgrepo.com/show/353396/angular-icon.svg' },
        { name: 'ReactJS', icon: 'https://www.svgrepo.com/show/452092/react.svg' },
        { name: 'TypeScript', icon: 'https://www.svgrepo.com/show/374144/typescript.svg' },
        { name: 'JavaScript', icon: 'https://www.svgrepo.com/show/303206/javascript-logo.svg' },
        { name: 'HTML', icon: 'https://www.svgrepo.com/show/452228/html-5.svg' },
        { name: 'CSS', icon: 'https://www.svgrepo.com/show/452185/css-3.svg' },
        { name: 'Bootstrap', icon: 'https://www.svgrepo.com/show/303293/bootstrap-4-logo.svg' },
        { name: 'Scss', icon: 'https://www.svgrepo.com/show/374068/scss.svg' }
      ]
    },
     { 
      title: 'BackEnd & API Development', 
      isOpen: false,
      skills: [
        { name: 'Node.js', icon: 'https://www.svgrepo.com/show/452075/node-js.svg' },
        { name: 'Express.js', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4T1YOdxe--UDu6VlEaqifJFs_dIXyiJUM0A&s' },
        { name: 'PHP', icon: 'https://www.svgrepo.com/show/452088/php.svg' },
        { name: 'Spring Boot', icon: 'https://www.svgrepo.com/show/354380/spring-icon.svg' },
        { name: 'REST APIs', icon: 'https://www.svgrepo.com/show/354420/swagger.svg' },
        { name: 'JSON', icon: 'https://uxwing.com/wp-content/themes/uxwing/download/file-and-folder-type/file-json-color-green-icon.png' }
      ]
    },
    { 
      title: 'QA & Testing Tools', 
      isOpen: false,
      skills: [
        { name: 'Selenium', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_DarBcrJVsDdTMLc7-eMRqG28YYDDeCvdkw&s' },
        { name: 'Cypress', icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU-L9SzX9DNWbVPRs2aO6DcgGi2-TOHXNwIA&s' },
        { name: 'Postman', icon: 'https://www.svgrepo.com/show/354202/postman-icon.svg' },
        { name: 'Jira', icon: 'https://staging.svgrepo.com/show/353935/jira.svg' }
      ]
    },
    { 
      title: 'WebScraping & Automation', 
      isOpen: false,
      skills: [
        { name: 'Python', icon: 'https://www.svgrepo.com/show/452091/python.svg' },
        { name: 'Beautiful Soup', icon: 'https://datascientest.com/en/files/2024/01/beautiful-soup.png' },
      ]
    },
    { 
      title: 'Databases & Data Management', 
      isOpen: false,
      skills: [
        { name: 'MongoDB', icon: 'https://staging.svgrepo.com/show/331488/mongodb.svg' },
        { name: 'MySQL', icon: 'https://www.svgrepo.com/show/303251/mysql-logo.svg' },
      ]
    },
     { 
      title: 'Programming Languages', 
      isOpen: false,
      skills: [
        { name: 'C', icon: 'https://www.svgrepo.com/show/373484/c3.svg' },
        { name: 'C#', icon: 'https://www.svgrepo.com/show/452184/csharp.svg' },
        { name: 'C++', icon: 'https://www.svgrepo.com/show/452184/csharp.svg' },
        { name: 'Java', icon: 'https://www.svgrepo.com/show/303388/java-4-logo.svg' }
      ]
    },
    { 
      title: 'Development & Design Tools', 
      isOpen: false,
      skills: [
        { name: 'Github', icon: 'https://www.svgrepo.com/show/475654/github-color.svg' },
        { name: 'Figma', icon: 'https://www.svgrepo.com/show/303210/figma-1-logo.svg' },
      ]
    }
  ];

  toggleGroup(group: any) {
    group.isOpen = !group.isOpen;
  }


  async copyPhoneNumber() {
    try {
      const number = this.phoneNumber();
      await navigator.clipboard.writeText(number);
      this.snackBar.open("Number is copied", "Dismiss", {
        duration: 2000,
        horizontalPosition: "left",
        verticalPosition: "bottom",
      });
    } catch (err) {
      console.error("Failed to copy phone number:", err);
      this.snackBar.open("Failed to copy number", "Dismiss", {
        duration: 2000,
      });
    }
  }

  copyEmailAddress() {
    const email = "janani99824@gmail.com";
    if (this.isBrowser && navigator.clipboard) {
      navigator.clipboard
        .writeText(email)
        .then(() => {
          this.snackBar.open("Email address copied to clipboard!", "Close", {
            duration: 3000,
            horizontalPosition: "left",
            verticalPosition: "bottom",
          });
        })
        .catch((err) => {
          console.error("Could not copy text: ", err);
          this.snackBar.open("Failed to copy email address!", "Dismiss", {
            duration: 4000,
            horizontalPosition: "left",
            verticalPosition: "bottom",
          });
        });
    }
  }

  async onSubmit() {
    if (this.contactForm.valid) {
      const { email, message } = this.contactForm.value;

      const serviceID = emailConfig.serviceId;
      const templateID = emailConfig.templateId;
      const publicKey = emailConfig.publicKey;

      const templateParams = {
        from_email: email,
        message: message,
      };

      try {
        const response = await emailjs.send(
          serviceID,
          templateID,
          templateParams,
          publicKey
        );
        console.log("SUCCESS!", response.status, response.text);
        this.snackBar.open(
          "Your message has been sent successfully!",
          "Dismiss",
          {
            duration: 4000,
            horizontalPosition: "center",
            verticalPosition: "bottom",
          }
        );
        this.contactForm.reset();
      } catch (error) {
        console.error("FAILED...", error);
        this.snackBar.open(
          "Failed to send your message. Please try again later.",
          "Dismiss",
          {
            duration: 4000,
            horizontalPosition: "center",
            verticalPosition: "bottom",
          }
        );
      }
    } else {
      this.snackBar.open("Please check the form for errors.", "Dismiss", {
        duration: 3000,
        horizontalPosition: "center",
        verticalPosition: "bottom",
      });
    }
  }

  imagepath = signal("https://www.svgrepo.com/show/353396/angular-icon.svg");
  imagepath1 = signal("https://www.svgrepo.com/show/452092/react.svg");
  imagepath2 = signal("https://www.svgrepo.com/show/452091/python.svg");
  imagepath3 = signal("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_DarBcrJVsDdTMLc7-eMRqG28YYDDeCvdkw&s");
  imagepath4 = signal("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU-L9SzX9DNWbVPRs2aO6DcgGi2-TOHXNwIA&s");
  imagepath5 = signal("https://www.svgrepo.com/show/354380/spring-icon.svg");
  imagepath6 = signal("https://uxwing.com/wp-content/themes/uxwing/download/file-and-folder-type/file-json-color-green-icon.png");
  imagepath7 = signal("https://www.svgrepo.com/show/303293/bootstrap-4-logo.svg");
  imagepath8 = signal("https://www.svgrepo.com/show/354202/postman-icon.svg");
  imagepath18 = signal("https://www.svgrepo.com/show/452075/node-js.svg");
  imagepath9 = signal("https://www.svgrepo.com/show/303388/java-4-logo.svg");
  imagepath10 = signal("https://www.svgrepo.com/show/374144/typescript.svg");
  imagepath11 = signal("https://www.svgrepo.com/show/452228/html-5.svg");
  imagepath12 = signal("https://www.svgrepo.com/show/452185/css-3.svg");
  imagepath13 = signal("https://staging.svgrepo.com/show/353935/jira.svg");
  imagepath14 = signal("https://staging.svgrepo.com/show/353935/jira.svg");
  imagepath17 = signal("https://staging.svgrepo.com/show/331488/mongodb.svg");
  imagepath15 = signal("https://www.svgrepo.com/show/303251/mysql-logo.svg");
  imagepath16 = signal("https://www.svgrepo.com/show/303210/figma-1-logo.svg");

  responsiveOptions = [
    { breakpoint: '1400px', numVisible: 2, numScroll: 1 },
    { breakpoint: '1024px', numVisible: 1, numScroll: 1 },
    { breakpoint: '768px', numVisible: 1, numScroll: 1 },
  ];
}