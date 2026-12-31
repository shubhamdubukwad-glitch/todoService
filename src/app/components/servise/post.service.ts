import { Injectable } from '@angular/core';
import { Ipost } from '../MODELS/postInter';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  postArr: Array<Ipost> = [
    {
      id: 'POST101',
      title: 'Introduction to Angular',
      body: 'Angular is a powerful frontend framework used to develop dynamic web applications. It provides components, services, routing, data binding and dependency injection for building modern applications.'
    },
    {
      id: 'POST102',
      title: 'Learning JavaScript',
      body: 'JavaScript is a popular programming language used to create interactive websites. Developers use variables, functions, objects, arrays and events to build dynamic frontend applications.'
    },
    {
      id: 'POST103',
      title: 'Understanding HTML',
      body: 'HTML stands for HyperText Markup Language. It provides the basic structure of web pages using elements like headings, paragraphs, images, tables, forms and links.'
    },
    {
      id: 'POST104',
      title: 'CSS Web Designing',
      body: 'CSS is used to style HTML elements and create attractive websites. It helps developers manage colors, fonts, spacing, layouts, animations and responsive designs.'
    },
    {
      id: 'POST105',
      title: 'Bootstrap Framework',
      body: 'Bootstrap is a popular CSS framework used for responsive web development. It provides ready-made classes, components, grids, buttons, cards and navigation bars.'
    },
    {
      id: 'POST106',
      title: 'Introduction to Python',
      body: 'Python is a beginner-friendly programming language used in web development, automation, artificial intelligence and data science. Its simple syntax makes learning programming easier.'
    },
    {
      id: 'POST107',
      title: 'Database Management',
      body: 'Database management helps developers store, organize and retrieve information efficiently. Databases are commonly used in websites, mobile applications, business systems and software projects.'
    },
    {
      id: 'POST108',
      title: 'Learning TypeScript',
      body: 'TypeScript is a programming language developed by Microsoft. It adds static typing to JavaScript and helps developers write cleaner, safer and maintainable application code.'
    },
    {
      id: 'POST109',
      title: 'Node JS Development',
      body: 'Node.js allows developers to execute JavaScript outside the browser. It is commonly used to create backend applications, REST APIs, servers and real-time applications.'
    },
    {
      id: 'POST110',
      title: 'Express JS Framework',
      body: 'Express.js is a lightweight Node.js framework used for backend development. It simplifies routing, middleware handling, request processing and building RESTful application programming interfaces.'
    },
    {
      id: 'POST111',
      title: 'Web Development Career',
      body: 'Web development offers exciting career opportunities for beginners and experienced professionals. Learning frontend, backend, databases and problem-solving skills helps developers build successful careers.'
    },
    {
      id: 'POST112',
      title: 'Responsive Website Design',
      body: 'Responsive web design makes websites work properly on different screen sizes. Developers use flexible layouts, media queries and responsive frameworks to improve user experience.'
    },
    {
      id: 'POST113',
      title: 'Understanding Angular Components',
      body: 'Angular components are the basic building blocks of Angular applications. Each component contains TypeScript logic, HTML templates and CSS styles to manage specific user interface sections.'
    },
    {
      id: 'POST114',
      title: 'Angular Services',
      body: 'Angular services help developers share data and functionality between multiple components. They are commonly used for API communication, business logic and managing application information.'
    },
    {
      id: 'POST115',
      title: 'Learning Reactive Forms',
      body: 'Reactive forms provide a structured approach to handling user input in Angular applications. Developers can create form controls, validations, error messages and dynamic form fields.'
    },
    {
      id: 'POST116',
      title: 'Introduction to MongoDB',
      body: 'MongoDB is a NoSQL database that stores information in flexible document formats. It helps developers manage application data without requiring traditional relational database tables.'
    },
    {
      id: 'POST117',
      title: 'Importance of Programming',
      body: 'Programming teaches logical thinking and problem-solving skills. Developers use programming languages to create websites, mobile applications, desktop software and solutions for real-world problems.'
    },
    {
      id: 'POST118',
      title: 'Frontend Developer Skills',
      body: 'Frontend developers create the visual parts of websites and applications. They work with HTML, CSS, JavaScript, Angular, responsive layouts and user interface design.'
    },
    {
      id: 'POST119',
      title: 'API Integration',
      body: 'API integration allows different applications to communicate and exchange information. Developers use HTTP methods such as GET, POST, PUT and DELETE to manage application data.'
    },
    {
      id: 'POST120',
      title: 'Software Development',
      body: 'Software development involves planning, designing, coding, testing and maintaining applications. Developers follow different methodologies to create reliable software that solves user requirements.'
    }
  ];
  constructor() { }

  editpostsub$: Subject<Ipost> = new Subject<Ipost>()

  fetchPost() {
    return this.postArr
  }

  AddPost(post: Ipost) {
    this.postArr.unshift(post)
  }

  updatePost(updatePost: Ipost) {
    let getIndex = this.postArr.findIndex(t => t.id === updatePost.id)
    this.postArr[getIndex] = updatePost
  }

  deltePost(id: string) {
    let getIndex = this.postArr.findIndex(t => t.id === id)
    this.postArr.splice(getIndex, 1)
  }
}
