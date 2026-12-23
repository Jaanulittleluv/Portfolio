import {
  ChangeDetectionStrategy,
  Component,
  Inject,
  OnInit,
  PLATFORM_ID,
  signal
} from "@angular/core";
import { CommonModule, isPlatformBrowser } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { Menubar } from "primeng/menubar";
import { MenuItem } from "primeng/api";
import { CardModule } from "primeng/card";
import { ButtonModule } from "primeng/button";
import { FieldsetModule } from "primeng/fieldset";
import { AvatarModule } from "primeng/avatar";
import { CarouselModule } from "primeng/carousel";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from "@angular/forms";
import { InputTextModule } from "primeng/inputtext";
import { FloatLabelModule } from "primeng/floatlabel";
import emailjs from "emailjs-com";
import { emailConfig } from "./email.config";

interface Project {
  title: string;
  tech: string;
  description: string;
  url: string;
}

interface Skill {
  name: string;
  icon: string;
}

interface SkillGroup {
  title: string;
  isOpen: boolean;
  skills: Skill[];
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
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App implements OnInit {
  readonly isBrowser: boolean;
  items: MenuItem[] = [];
  contactForm!: FormGroup;

  imageProfile = "assets/j.png";

  phoneNumber = signal("+94754019752");
  linkedinUrl = signal("https://www.linkedin.com/in/janani-thavarajah-52987a1b2");
  githubUrl = signal("https://github.com/Jaanulittleluv");
  cvUrl = signal("https://drive.google.com/file/d/1gaIU3W1GPeFhEGJ9TMMjtIYXhCZrNDY2/view?usp=sharing");

  projectsection: Project[] = [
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
      description: "A simple form web application that allows users to add, edit, and delete records (CRUD). It is built using the MERN stack and tested with Postman.",
      url: "https://github.com/Jaanulittleluv/FormApp-NodeJS-"
    },
    {
      title: "Bookrates",
      tech: "Python",
      description: "A Python project that scrapes a list of top books from Goodreads and saves them to a text file. It uses Selenium to handle dynamic web content and BeautifulSoup to parse HTML.",
      url: "https://github.com/Jaanulittleluv/BookRates"
    },
    {
      title: "Book App",
      tech: "Angular",
      description: "A dynamic book search application developed using Angular, TypeScript, and CSS, integrating the Google Books API to retrieve and display detailed information based on user queries.",
      url: "https://github.com/Jaanulittleluv/BookApp"
    },
    {
      title: "Cypress",
      tech: "Python",
      description: "A portfolio application tested using Cypress to verify URLs and navigation paths. The tests ensure each page loads successfully, and screenshots are captured to document test results.",
      url: "https://github.com/Jaanulittleluv/Cypress"
    },
    {
      title: "Selenium",
      tech: "Python",
      description: "A Selenium testing project designed to automate and validate key user flows on a sample e-commerce website, including sign-in, navigation, adding products to the cart, and completing a purchase process.",
      url: "https://github.com/Jaanulittleluv/Selenium"
    },
    {
      title: "Spring Boot Project",
      tech: "Spring Boot",
      description: "A Spring Boot project demonstrating RESTful API operations such as GET, POST, and PUT. It integrates MySQL for data management and uses Postman to validate endpoint functionality.",
      url: "https://github.com/Jaanulittleluv/SpringBoot"
    },
    {
      title: "SQL Data Management",
      tech: "MySQL",
      description: "A SQL project where a web application saves data to a database. The webpage was created using PHP, HTML, Bootstrap, and SQL.",
      url: "https://github.com/Jaanulittleluv/sql-employee-data-management"
    },
    {
      title: "Bear Jump",
      tech: "JavaScript",
      description: "A mini-game developed using JavaScript, HTML, and CSS, featuring a bear character that jumps over obstacles, showcasing interactive gameplay.",
      url: "https://github.com/Jaanulittleluv/Bear-Jump"
    }
  ];

  skillGroups: SkillGroup[] = [
    {
      title: "FrontEnd Development",
      isOpen: false,
      skills: [
        { name: "Angular", icon: "https://www.svgrepo.com/show/353396/angular-icon.svg" },
        { name: "ReactJS", icon: "https://www.svgrepo.com/show/452092/react.svg" },
        { name: "TypeScript", icon: "https://www.svgrepo.com/show/374144/typescript.svg" },
        { name: "JavaScript", icon: "https://www.svgrepo.com/show/303206/javascript-logo.svg" },
        { name: "HTML", icon: "https://www.svgrepo.com/show/452228/html-5.svg" },
        { name: "CSS", icon: "https://www.svgrepo.com/show/452185/css-3.svg" },
        { name: "Bootstrap", icon: "https://www.svgrepo.com/show/303293/bootstrap-4-logo.svg" },
        { name: "SCSS", icon: "https://www.svgrepo.com/show/374068/scss.svg" }
      ]
    },
    {
      title: "BackEnd & API Development",
      isOpen: false,
      skills: [
        { name: "Node.js", icon: "https://www.svgrepo.com/show/452075/node-js.svg" },
        { name: "Express.js", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4T1YOdxe--UDu6VlEaqifJFs_dIXyiJUM0A&s" },
        { name: "PHP", icon: "https://www.svgrepo.com/show/452088/php.svg" },
        { name: "Spring Boot", icon: "https://www.svgrepo.com/show/354380/spring-icon.svg" },
        { name: "REST APIs", icon: "https://www.svgrepo.com/show/354420/swagger.svg" },
        { name: "JSON", icon: "https://uxwing.com/wp-content/themes/uxwing/download/file-and-folder-type/file-json-color-green-icon.png" }
      ]
    },
    {
      title: "QA & Testing Tools",
      isOpen: false,
      skills: [
        { name: "Selenium", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_DarBcrJVsDdTMLc7-eMRqG28YYDDeCvdkw&s" },
        { name: "Cypress", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU-L9SzX9DNWbVPRs2aO6DcgGi2-TOHXNwIA&s" },
        { name: "Postman", icon: "https://www.svgrepo.com/show/354202/postman-icon.svg" },
        { name: "Jira", icon: "https://staging.svgrepo.com/show/353935/jira.svg" }
      ]
    },
    {
      title: "Web Scraping & Automation",
      isOpen: false,
      skills: [
        { name: "Python", icon: "https://www.svgrepo.com/show/452091/python.svg" },
        { name: "Beautiful Soup", icon: "https://datascientest.com/en/files/2024/01/beautiful-soup.png" }
      ]
    },
    {
      title: "Databases & Data Management",
      isOpen: false,
      skills: [
        { name: "MongoDB", icon: "https://staging.svgrepo.com/show/331488/mongodb.svg" },
        { name: "MySQL", icon: "https://www.svgrepo.com/show/303251/mysql-logo.svg" }
      ]
    },
    {
      title: "Programming Languages",
      isOpen: false,
      skills: [
        { name: "C", icon: "https://www.svgrepo.com/show/373484/c3.svg" },
        { name: "C#", icon: "https://www.svgrepo.com/show/452184/csharp.svg" },
        { name: "C++", icon: "https://www.svgrepo.com/show/452184/csharp.svg" },
        { name: "Java", icon: "https://www.svgrepo.com/show/303388/java-4-logo.svg" }
      ]
    },
    {
      title: "Development & Design Tools",
      isOpen: false,
      skills: [
        { name: "GitHub", icon: "https://www.svgrepo.com/show/475654/github-color.svg" },
        { name: "Figma", icon: "https://www.svgrepo.com/show/303210/figma-1-logo.svg" }
      ]
    }
  ];

  responsiveOptions = [
    { breakpoint: "1400px", numVisible: 2, numScroll: 1 },
    { breakpoint: "1024px", numVisible: 1, numScroll: 1 },
    { breakpoint: "768px", numVisible: 1, numScroll: 1 }
  ];

  constructor(
    private snackBar: MatSnackBar,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.items = [
      {
        label: "About Me",
        icon: "pi pi-user",
        command: () => this.scrollToSection("aboutme")
      },
      {
        label: "Projects",
        icon: "pi pi-briefcase",
        command: () => this.scrollToSection("projects")
      },
      {
        label: "Work Experience",
        icon: "pi pi-id-card",
        command: () => this.scrollToSection("workexperience")
      },
      {
        label: "Technical Skills",
        icon: "pi pi-star",
        command: () => this.scrollToSection("technicalskills")
      },
      {
        label: "Contact Me",
        icon: "pi pi-envelope",
        command: () => this.scrollToSection("contactme")
      }
    ];

    this.contactForm = new FormGroup({
      email: new FormControl("", {
        nonNullable: true,
        validators: [Validators.required, Validators.email]
      }),
      message: new FormControl("", {
        nonNullable: true,
        validators: [Validators.required]
      })
    });

    if (this.isBrowser) {
      window.setTimeout(() => this.scrollToSection("aboutme"), 300);
    }
  }

  scrollToSection(sectionId: string): void {
    if (!this.isBrowser) return;

    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  toggleGroup(group: SkillGroup): void {
    group.isOpen = !group.isOpen;
  }

  async copyPhoneNumber(): Promise<void> {
    if (!this.isBrowser || !navigator.clipboard) {
      this.showMessage("Clipboard access is not available in this browser.");
      return;
    }

    try {
      await navigator.clipboard.writeText(this.phoneNumber());
      this.showMessage("Phone number copied to clipboard!");
    } catch (error) {
      console.error("Failed to copy phone number:", error);
      this.showMessage("Failed to copy phone number. Please try again.");
    }
  }

  async copyEmailAddress(): Promise<void> {
    const email = "janani99824@gmail.com";

    if (!this.isBrowser || !navigator.clipboard) {
      this.showMessage("Clipboard access is not available in this browser.");
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      this.showMessage("Email address copied to clipboard!");
    } catch (error) {
      console.error("Could not copy email address:", error);
      this.showMessage("Failed to copy email address.");
    }
  }

  async onSubmit(): Promise<void> {
    if (!this.isBrowser) return;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.showMessage("Please check the form for errors.");
      return;
    }

    const { email, message } = this.contactForm.getRawValue();

    const templateParams = {
      from_email: email,
      message
    };

    try {
      const response = await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        templateParams,
        emailConfig.publicKey
      );

      console.log("EmailJS success:", response.status, response.text);
      this.showMessage("Your message has been sent successfully!");
      this.contactForm.reset();
    } catch (error) {
      console.error("EmailJS failed:", error);
      this.showMessage("Failed to send your message. Please try again later.");
    }
  }

  private showMessage(message: string): void {
    this.snackBar.open(message, "Dismiss", {
      duration: 3500,
      horizontalPosition: "center",
      verticalPosition: "bottom"
    });
  }
}
