# Complete source code — Alazar Desalegne Portfolio

This reference contains the full source for each HTML page and shared CSS/JavaScript/PHP file. The editable files also remain separated in their normal folders.

## `index.html`

````html
<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="author" content="Alazar Desalegne">

<meta name="keywords" content="
Web Developer,
Frontend Developer,
PHP Developer,
HTML CSS JavaScript,
MySQL,
Portfolio
">


<meta property="og:title" content="Alazar Desalegne | Web Developer">

<meta property="og:description" content="Professional Web Developer Portfolio">

<meta property="og:type" content="website">
<title>Alazar Desalegne | Web Developer</title>

<meta name="description" content="Alazar Desalegne - Professional Web Developer Portfolio">

<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/responsive.css">
<link rel="stylesheet" href="css/animation.css">
<link rel="stylesheet" href="css/theme-refresh.css">

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

</head>


<body>


<!-- Loading Screen -->

<div class="loader">

<div class="loader-circle"></div>

</div>



<!-- Header -->

<header>

<nav class="navbar container">

<a href="index.html" class="logo">
Alazar<span>.</span>
</a>


<ul class="nav-links">

<li><a class="active" href="#home">Home</a></li>

<li><a href="about.html">About</a></li>

<li><a href="#skills">Skills</a></li>

<li><a href="projects.html">Projects</a></li>

<li><a href="certificates.html">Certificates</a></li>

<li><a href="contact.html">Contact</a></li>

<li><a href="resume.html">Resume</a></li>


</ul>


<div class="nav-buttons">

<button id="theme-toggle" type="button" aria-label="Toggle color theme" title="Toggle color theme">
<i class="fa-solid fa-moon"></i>
</button>


<button class="menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false">

<i class="fa-solid fa-bars"></i>

</button>

</div>


</nav>

</header>




<!-- Hero Section -->


<section class="hero" id="home">


<div class="container hero-container">


<div class="hero-content">


<p class="welcome">
Hello, I'm
</p>


<h1>
Alazar Desalegne
</h1>


<h2>
I'm a 
<span class="typing"></span>
</h2>


<p>

I am a passionate Web Developer who creates modern,
responsive and user-friendly websites using clean code
and creative design.

</p>



<div class="hero-buttons">


<a href="projects.html" class="btn">
View Projects
</a>


<a href="contact.html" class="btn outline">
Request CV
</a>


</div>


<div class="social-links">

<a href="#">
<i class="fab fa-github"></i>
</a>

<a href="#">
<i class="fab fa-linkedin"></i>
</a>

<a href="#">
<i class="fab fa-instagram"></i>
</a>

<a href="#">
<i class="fab fa-telegram"></i>
</a>

</div>


</div>




<div class="hero-image">


<div class="image-box">


<img src="images/alazar.png" alt="Alazar Profile">


</div>


</div>


</div>


</section>






<!-- About Preview -->


<section class="about-preview">


<div class="container">


<div class="section-title">

<p>About Me</p>

<h2>
Creative Web Developer
</h2>

</div>



<div class="about-card">


<p>

I build professional websites and web applications
with modern technologies. My goal is to create fast,
beautiful and easy-to-use digital experiences.

</p>



<a href="about.html" class="btn">
Read More
</a>


</div>


</div>


</section>






<!-- Skills -->


<section class="skills" id="skills">


<div class="container">


<div class="section-title">

<p>My Skills</p>

<h2>
Technologies I Use
</h2>

</div>



<div class="skills-container">


<div class="skill-card">

<i class="fa-brands fa-html5"></i>

<h3>HTML5</h3>

<div class="progress">

<span style="width:95%"></span>

</div>

</div>



<div class="skill-card">

<i class="fa-brands fa-css3-alt"></i>

<h3>CSS3</h3>

<div class="progress">

<span style="width:90%"></span>

</div>

</div>




<div class="skill-card">

<i class="fa-brands fa-js"></i>

<h3>JavaScript</h3>

<div class="progress">

<span style="width:85%"></span>

</div>

</div>





<div class="skill-card">

<i class="fa-brands fa-php"></i>

<h3>PHP</h3>

<div class="progress">

<span style="width:85%"></span>

</div>

</div>




<div class="skill-card">

<i class="fa-solid fa-database"></i>

<h3>MySQL</h3>

<div class="progress">

<span style="width:80%"></span>

</div>

</div>



</div>


</div>


</section>







<!-- Services -->


<section class="services">


<div class="container">


<div class="section-title">

<p>Services</p>

<h2>
What I Do
</h2>

</div>




<div class="service-grid">


<div class="service-card">

<i class="fa-solid fa-code"></i>

<h3>
Website Development
</h3>

<p>
Building responsive and professional websites.
</p>

</div>



<div class="service-card">

<i class="fa-solid fa-palette"></i>

<h3>
UI Design
</h3>

<p>
Creating attractive and modern interfaces.
</p>

</div>




<div class="service-card">

<i class="fa-solid fa-database"></i>

<h3>
Database Systems
</h3>

<p>
Developing PHP and MySQL applications.
</p>

</div>


</div>


</div>


</section>






<!-- Statistics -->


<section class="stats">


<div class="container stats-container">


<div>

<h2>10+</h2>

<p>Projects</p>

</div>


<div>

<h2>5+</h2>

<p>Technologies</p>

</div>


<div>

<h2>100%</h2>

<p>Commitment</p>

</div>


</div>


</section>








<!-- Contact CTA -->


<section class="cta">


<div class="container">


<h2>
Have a Project Idea?
</h2>


<p>
Let's create something amazing together.
</p>


<a href="contact.html" class="btn">
Contact Me
</a>


</div>


</section>







<!-- Footer -->


<footer>


<div class="container">


<p>

© 2026 Alazar Desalegne. All Rights Reserved.

</p>


</div>


</footer>






<script src="js/script.js"></script>

<script src="js/typing.js"></script>

<script src="js/darkmode.js"></script>

<button id="topBtn">

<i class="fa-solid fa-arrow-up"></i>

</button>
</body>

</html>
````

## `about.html`

````html
<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="author" content="Alazar Desalegne">

<meta name="keywords" content="
Web Developer,
Frontend Developer,
PHP Developer,
HTML CSS JavaScript,
MySQL,
Portfolio
">


<meta property="og:title" content="Alazar Desalegne | Web Developer">

<meta property="og:description" content="Professional Web Developer Portfolio">

<meta property="og:type" content="website">
<title>About | Alazar Desalegne</title>

<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/responsive.css">
<link rel="stylesheet" href="css/animation.css">
<link rel="stylesheet" href="css/theme-refresh.css">

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

</head>


<body>


<div class="loader">

<div class="loader-circle"></div>

</div>



<header>

<nav class="navbar container">

<a href="index.html" class="logo">
Alazar<span>.</span>
</a>


<ul class="nav-links">

<li><a href="index.html">Home</a></li>

<li><a class="active" href="about.html">About</a></li>

<li><a href="projects.html">Projects</a></li>

<li><a href="certificates.html">Certificates</a></li>

<li><a href="contact.html">Contact</a></li>

<li><a href="resume.html">Resume</a></li>

</ul>


<div class="nav-buttons">

<button id="theme-toggle" type="button" aria-label="Toggle color theme" title="Toggle color theme">
<i class="fa-solid fa-moon"></i>
</button>


<button class="menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false">

<i class="fa-solid fa-bars"></i>

</button>

</div>


</nav>

</header>





<section class="hero about-page">


<div class="container about">


<div class="about-image">


<div class="image-box">

<img src="images/alazar.png" alt="Alazar">

</div>


</div>





<div class="about-content">


<p class="welcome">
Who I Am
</p>


<h1>
About Me
</h1>



<p>

I am Alazar Desalegne, a Web Developer passionate about
creating modern, responsive, and user-friendly websites.

I enjoy turning ideas into real digital solutions using
clean code and creative design.

</p>



<p>

My focus is building websites and web applications that
are fast, secure, and easy to use. I continuously improve
my skills by learning new technologies and working on
practical projects.

</p>



<a href="contact.html" class="btn">

Request CV

</a>


</div>


</div>


</section>







<!-- Personal Information -->


<section>


<div class="container">


<div class="section-title">

<p>Information</p>

<h2>Personal Details</h2>

</div>




<div class="service-grid">


<div class="service-card">

<i class="fa-solid fa-user"></i>

<h3>Name</h3>

<p>
Alazar Desalegne
</p>

</div>



<div class="service-card">

<i class="fa-solid fa-code"></i>

<h3>Profession</h3>

<p>
Web Developer
</p>

</div>




<div class="service-card">

<i class="fa-solid fa-location-dot"></i>

<h3>Location</h3>

<p>
Addis Ababa, Ethiopia
</p>

</div>


</div>


</div>


</section>







<!-- Education Timeline -->


<section>


<div class="container">


<div class="section-title">

<p>Education</p>

<h2>My Journey</h2>

</div>



<div class="about-card">


<h3>
Web Development Learning
</h3>


<p>

Studied and practiced HTML, CSS, JavaScript,
PHP, MySQL, database design, and modern web
development techniques.

</p>


</div>



</div>


</section>







<!-- Experience -->


<section>


<div class="container">


<div class="section-title">

<p>Experience</p>

<h2>What I Have Done</h2>

</div>




<div class="service-grid">



<div class="service-card">

<i class="fa-solid fa-laptop-code"></i>

<h3>
Web Projects
</h3>

<p>

Developed websites and database-based systems
using modern web technologies.

</p>

</div>



<div class="service-card">

<i class="fa-solid fa-database"></i>

<h3>
Database Development
</h3>

<p>

Created database structures and applications
using MySQL.

</p>

</div>



<div class="service-card">

<i class="fa-solid fa-paintbrush"></i>

<h3>
UI Design
</h3>

<p>

Designed clean and attractive user interfaces.

</p>

</div>



</div>


</div>


</section>






<footer>

<p>

© 2026 Alazar Desalegne | All Rights Reserved

</p>

</footer>





<script src="js/script.js"></script>

<script src="js/darkmode.js"></script>

<button id="topBtn">

<i class="fa-solid fa-arrow-up"></i>

</button>
</body>

</html>
````

## `projects.html`

````html
<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="author" content="Alazar Desalegne">

<meta name="keywords" content="
Web Developer,
Frontend Developer,
PHP Developer,
HTML CSS JavaScript,
MySQL,
Portfolio
">


<meta property="og:title" content="Alazar Desalegne | Web Developer">

<meta property="og:description" content="Professional Web Developer Portfolio">

<meta property="og:type" content="website">
<title>Projects | Alazar Desalegne</title>

<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/responsive.css">
<link rel="stylesheet" href="css/animation.css">
<link rel="stylesheet" href="css/theme-refresh.css">

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

</head>


<body>


<div class="loader">

<div class="loader-circle"></div>

</div>




<header>

<nav class="navbar container">


<a href="index.html" class="logo">
Alazar<span>.</span>
</a>



<ul class="nav-links">

<li>
<a href="index.html">Home</a>
</li>


<li>
<a href="about.html">About</a>
</li>


<li>
<a class="active" href="projects.html">Projects</a>
</li>


<li>
<a href="certificates.html">Certificates</a>
</li>


<li>
<a href="contact.html">Contact</a>
</li>


<li>
<a href="resume.html">Resume</a>
</li>


</ul>



<div class="nav-buttons">

<button id="theme-toggle" type="button" aria-label="Toggle color theme" title="Toggle color theme">
<i class="fa-solid fa-moon"></i>
</button>


<button class="menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false">

<i class="fa-solid fa-bars"></i>

</button>

</div>


</nav>

</header>






<section class="hero small-hero">


<div class="container">


<div class="section-title">


<p>
My Work
</p>


<h2>
Featured Projects
</h2>


</div>


</div>


</section>







<!-- Project Filter -->


<section>


<div class="container">



<div class="filter-buttons">


<button class="filter active" data-filter="all">
All
</button>


<button class="filter" data-filter="web">
Web
</button>


<button class="filter" data-filter="php">
PHP
</button>


<button class="filter" data-filter="database">
Database
</button>



</div>







<div class="project-grid">






<!-- Project 1 -->


<div class="project-card" data-category="php">


<img src="images/projects/school.svg" alt="Illustration of a school management system project">



<div class="project-content">


<h3>
School Management System
</h3>


<p>

A complete school management system with
students, teachers, classes and database
management.

</p>



<div class="tags">

<span>
PHP
</span>

<span>
MySQL
</span>

<span>
CSS
</span>

</div>



<div class="project-links">

<a href="contact.html" class="btn">
Discuss Project
</a>


<a href="https://github.com/AlazarDesalegn" class="btn outline" target="_blank" rel="noopener noreferrer">
GitHub Profile
</a>


</div>


</div>


</div>







<!-- Project 2 -->


<div class="project-card" data-category="web">


<img src="images/projects/portfolio.svg" alt="Illustration of a personal portfolio project">



<div class="project-content">


<h3>
Personal Portfolio Website
</h3>



<p>

Modern responsive portfolio website with
animations, dark mode and professional UI.

</p>



<div class="tags">

<span>
HTML
</span>

<span>
CSS
</span>

<span>
JavaScript
</span>

</div>



<div class="project-links">

<a href="contact.html" class="btn">
Discuss Project
</a>


<a href="https://github.com/AlazarDesalegn" class="btn outline" target="_blank" rel="noopener noreferrer">
GitHub Profile
</a>


</div>



</div>


</div>








<!-- Project 3 -->


<div class="project-card" data-category="database">


<img src="images/projects/database.svg" alt="Illustration of a database management project">



<div class="project-content">


<h3>
Database Management System
</h3>


<p>

Designed database structures, ER diagrams,
SQL queries and management systems.

</p>



<div class="tags">

<span>
SQL
</span>


<span>
MySQL
</span>


<span>
ERD
</span>


</div>



<div class="project-links">


<a href="contact.html" class="btn">
Discuss Project
</a>


<a href="https://github.com/AlazarDesalegn" class="btn outline" target="_blank" rel="noopener noreferrer">
GitHub Profile
</a>



</div>


</div>


</div>





<!-- Project 4 -->


<div class="project-card" data-category="web">


<img src="images/projects/ecommerce.svg" alt="Illustration of an e-commerce website project">



<div class="project-content">


<h3>
E-Commerce Website
</h3>


<p>

Online shopping platform design with
product pages and user-friendly interface.

</p>



<div class="tags">

<span>
HTML
</span>

<span>
CSS
</span>

<span>
JavaScript
</span>


</div>



<div class="project-links">


<a href="contact.html" class="btn">
Discuss Project
</a>


<a href="https://github.com/AlazarDesalegn" class="btn outline" target="_blank" rel="noopener noreferrer">
GitHub Profile
</a>


</div>


</div>


</div>







</div>


</div>


</section>








<footer>

<p>

© 2026 Alazar Desalegne | All Rights Reserved

</p>

</footer>







<script src="js/script.js"></script>

<script src="js/darkmode.js"></script>

<script src="js/filter.js"></script>

<button id="topBtn">

<i class="fa-solid fa-arrow-up"></i>

</button>
</body>

</html>
````

## `certificates.html`

````html
<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="author" content="Alazar Desalegne">

<meta name="keywords" content="
Web Developer,
Frontend Developer,
PHP Developer,
HTML CSS JavaScript,
MySQL,
Portfolio
">


<meta property="og:title" content="Alazar Desalegne | Web Developer">

<meta property="og:description" content="Professional Web Developer Portfolio">

<meta property="og:type" content="website">
<title>Certificates | Alazar Desalegne</title>

<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/responsive.css">
<link rel="stylesheet" href="css/animation.css">
<link rel="stylesheet" href="css/theme-refresh.css">

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

</head>


<body>


<div class="loader">

<div class="loader-circle"></div>

</div>




<header>

<nav class="navbar container">


<a href="index.html" class="logo">

Alazar<span>.</span>

</a>



<ul class="nav-links">


<li>
<a href="index.html">
Home
</a>
</li>


<li>
<a href="about.html">
About
</a>
</li>


<li>
<a href="projects.html">
Projects
</a>
</li>


<li>
<a class="active" href="certificates.html">
Certificates
</a>
</li>


<li>
<a href="contact.html">
Contact
</a>
</li>


<li><a href="resume.html">Resume</a>
</li>

</ul>



<div class="nav-buttons">


<button id="theme-toggle" type="button" aria-label="Toggle color theme" title="Toggle color theme">

<i class="fa-solid fa-moon"></i>

</button>



<button class="menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false">

<i class="fa-solid fa-bars"></i>

</button>


</div>



</nav>


</header>







<section class="hero small-hero">


<div class="container">


<div class="section-title">


<p>
Achievements
</p>


<h2>
My Certificates
</h2>


</div>


</div>


</section>







<section>


<div class="container">



<div class="certificate-grid">





<div class="certificate-card">


<img src="images/certificates/web.svg" alt="Placeholder illustration for a certificate; replace with the real certificate image">


<div>


<h3>
Web Development Certificate
</h3>


<p>
HTML, CSS, JavaScript and Web Design
</p>


<span class="btn outline certificate-placeholder" aria-label="Placeholder: add the real certificate file">Add Certificate File</span>


</div>


</div>







<div class="certificate-card">


<img src="images/certificates/database.svg" alt="Placeholder illustration for a certificate; replace with the real certificate image">


<div>


<h3>
Database Certificate
</h3>


<p>
SQL and Database Management
</p>


<span class="btn outline certificate-placeholder" aria-label="Placeholder: add the real certificate file">Add Certificate File</span>


</div>


</div>







<div class="certificate-card">


<img src="images/certificates/php.svg" alt="Placeholder illustration for a certificate; replace with the real certificate image">


<div>


<h3>
PHP Development Certificate
</h3>


<p>
Backend Web Development
</p>


<span class="btn outline certificate-placeholder" aria-label="Placeholder: add the real certificate file">Add Certificate File</span>


</div>


</div>







</div>


</div>


</section>








<footer>


<p>

© 2026 Alazar Desalegne | All Rights Reserved

</p>


</footer>







<script src="js/script.js"></script>

<script src="js/darkmode.js"></script>

<button id="topBtn">

<i class="fa-solid fa-arrow-up"></i>

</button>
</body>

</html>
````

## `resume.html`

````html
<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="author" content="Alazar Desalegne">

<meta name="keywords" content="
Web Developer,
Frontend Developer,
PHP Developer,
HTML CSS JavaScript,
MySQL,
Portfolio
">


<meta property="og:title" content="Alazar Desalegne | Web Developer">

<meta property="og:description" content="Professional Web Developer Portfolio">

<meta property="og:type" content="website">
<title>Resume | Alazar Desalegne</title>

<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/responsive.css">
<link rel="stylesheet" href="css/animation.css">
<link rel="stylesheet" href="css/theme-refresh.css">

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

</head>


<body>


<div class="loader">

<div class="loader-circle"></div>

</div>




<header>

<nav class="navbar container">


<a href="index.html" class="logo">

Alazar<span>.</span>

</a>



<ul class="nav-links">


<li>
<a href="index.html">
Home
</a>
</li>


<li>
<a href="about.html">
About
</a>
</li>


<li>
<a href="projects.html">
Projects
</a>
</li>


<li>
<a class="active" href="resume.html">
Resume
</a>
</li>


<li>
<a href="contact.html">
Contact
</a>
</li>


</ul>



<div class="nav-buttons">


<button id="theme-toggle" type="button" aria-label="Toggle color theme" title="Toggle color theme">

<i class="fa-solid fa-moon"></i>

</button>


<button class="menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false">

<i class="fa-solid fa-bars"></i>

</button>


</div>


</nav>

</header>







<section class="hero small-hero">


<div class="container">


<div class="section-title">

<p>
My Career
</p>

<h2>
Resume
</h2>

</div>


</div>


</section>








<section>


<div class="container resume-container">



<a href="contact.html" class="btn">

Request My CV

</a>







<!-- Education -->


<div class="timeline">


<h2>
<i class="fa-solid fa-graduation-cap"></i>
Education
</h2>




<div class="timeline-item">


<span>
2023 - Present
</span>


<h3>
Web Development & Software Studies
</h3>


<p>

Learning web development, programming,
database systems and software technologies.

</p>


</div>





</div>







<!-- Experience -->


<div class="timeline">


<h2>
<i class="fa-solid fa-briefcase"></i>
Experience
</h2>





<div class="timeline-item">


<span>
2025 - Present
</span>


<h3>
Web Developer
</h3>


<p>

Creating responsive websites,
database applications and modern user interfaces.

</p>


</div>





<div class="timeline-item">


<span>
Projects
</span>


<h3>
Personal Development Projects
</h3>


<p>

Built portfolio websites, school systems,
database projects and web applications.

</p>


</div>



</div>






<!-- Skills -->


<div class="timeline">


<h2>

<i class="fa-solid fa-code"></i>

Technical Skills

</h2>



<div class="skill-list">


<span>
HTML5
</span>


<span>
CSS3
</span>


<span>
JavaScript
</span>


<span>
PHP
</span>


<span>
MySQL
</span>


<span>
UI Design
</span>


<span>
Responsive Design
</span>


<span>
Git
</span>


</div>


</div>






</div>


</section>







<footer>

<p>

© 2026 Alazar Desalegne | All Rights Reserved

</p>

</footer>






<script src="js/script.js"></script>

<script src="js/darkmode.js"></script>

<button id="topBtn">

<i class="fa-solid fa-arrow-up"></i>

</button>
</body>


</html>
````

## `contact.html`

````html
<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="author" content="Alazar Desalegne">

<meta name="keywords" content="
Web Developer,
Frontend Developer,
PHP Developer,
HTML CSS JavaScript,
MySQL,
Portfolio
">


<meta property="og:title" content="Alazar Desalegne | Web Developer">

<meta property="og:description" content="Professional Web Developer Portfolio">

<meta property="og:type" content="website">
<title>Contact | Alazar Desalegne</title>

<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/responsive.css">
<link rel="stylesheet" href="css/animation.css">
<link rel="stylesheet" href="css/theme-refresh.css">

<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

</head>


<body>


<div class="loader">

<div class="loader-circle"></div>

</div>




<header>

<nav class="navbar container">


<a href="index.html" class="logo">
Alazar<span>.</span>
</a>



<ul class="nav-links">


<li>
<a href="index.html">Home</a>
</li>


<li>
<a href="about.html">About</a>
</li>


<li>
<a href="projects.html">Projects</a>
</li>


<li>
<a href="certificates.html">Certificates</a>
</li>


<li>
<a class="active" href="contact.html">Contact</a>
</li>


<li><a href="resume.html">Resume</a></li>

</ul>



<div class="nav-buttons">

<button id="theme-toggle" type="button" aria-label="Toggle color theme" title="Toggle color theme">
<i class="fa-solid fa-moon"></i>
</button>


<button class="menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false">

<i class="fa-solid fa-bars"></i>

</button>


</div>


</nav>

</header>







<section class="hero small-hero">


<div class="container">


<div class="section-title">


<p>
Get In Touch
</p>


<h2>
Contact Me
</h2>


</div>


</div>


</section>







<section>


<div class="container contact-container">



<div class="contact-info">



<div class="service-card">


<i class="fa-solid fa-envelope"></i>


<h3>Email</h3>


<p>
your@email.com
</p>


</div>




<div class="service-card">


<i class="fa-solid fa-phone"></i>


<h3>Phone</h3>


<p>
+251 XX XXX XXXX
</p>


</div>




<div class="service-card">


<i class="fa-solid fa-location-dot"></i>


<h3>Location</h3>


<p>
Addis Ababa, Ethiopia
</p>


</div>




</div>







<div class="contact-form">


<form action="php/contact.php" method="POST">


<input type="text" 
name="name"
placeholder="Your Name"
required>



<input type="email"
name="email"
placeholder="Your Email"
required>



<input type="text"
name="subject"
placeholder="Subject"
required>



<textarea 
name="messoft rose"
rows="6"
placeholder="Your Messoft rose"
required></textarea>



<button class="btn" type="submit">

Send Messoft rose

</button>



</form>


</div>



</div>


</section>






<footer>


<p>

© 2026 Alazar Desalegne | All Rights Reserved

</p>


</footer>







<script src="js/script.js"></script>

<script src="js/darkmode.js"></script>
<button id="topBtn">

<i class="fa-solid fa-arrow-up"></i>

</button>

</body>


</html>
````

## `404.html`

````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="The requested page could not be found.">
  <title>Page Not Found | Alazar Desalegne</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/responsive.css">
  <link rel="stylesheet" href="css/animation.css">
  <link rel="stylesheet" href="css/theme-refresh.css">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body>
  <main class="hero">
    <div class="container">
      <div class="section-title">
        <p>Oops!</p>
        <h1 style="font-size:clamp(4rem,12vw,8rem);line-height:1;color:var(--primary)">404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are looking for may have moved or no longer exists.</p>
        <a href="index.html" class="btn">Go to Home <i class="fa-solid fa-arrow-right"></i></a>
      </div>
    </div>
  </main>
</body>
</html>
````

## `css/style.css`

````css
/* =========================
   Global Settings
========================= */

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Poppins',sans-serif;
    scroll-behavior:smooth;
}


:root{

    --primary:#2563eb;
    --secondary:#38bdf8;
    --bg:#0b1120;
    --card:#111827;
    --text:#ffffff;
    --gray:#94a3b8;
    --border:rgba(255,255,255,0.1);

}


.light-mode{

    --bg:#f8fafc;
    --card:#ffffff;
    --text:#111827;
    --gray:#475569;
    --border:rgba(0,0,0,0.1);

}



body{

    background:var(--bg);
    color:var(--text);
    overflow-x:hidden;

}


a{

    text-decoration:none;
    color:inherit;

}


.container{

    width:90%;
    max-width:1200px;
    margin:auto;

}


/* =========================
   Loader
========================= */


.loader{

    position:fixed;
    width:100%;
    height:100vh;
    background:#020617;
    display:flex;
    justify-content:center;
    align-items:center;
    z-index:9999;

}


.loader-circle{

    width:60px;
    height:60px;
    border:5px solid #334155;
    border-top-color:var(--primary);
    border-radius:50%;
    animation:spin 1s linear infinite;

}



@keyframes spin{

    100%{

        transform:rotate(360deg);

    }

}



/* =========================
   Navbar
========================= */


header{

    position:fixed;
    top:0;
    width:100%;
    z-index:1000;
    background:rgba(11,17,32,.75);
    backdrop-filter:blur(15px);

}



.navbar{

    height:80px;
    display:flex;
    justify-content:space-between;
    align-items:center;

}



.logo{

    font-size:32px;
    font-weight:800;

}



.logo span{

    color:var(--primary);

}



.nav-links{

    display:flex;
    gap:30px;
    list-style:none;

}



.nav-links a{

    color:var(--gray);
    font-weight:500;
    transition:.3s;

}



.nav-links a:hover,
.nav-links .active{

    color:var(--primary);

}



.nav-buttons{

    display:flex;
    gap:20px;
    align-items:center;

}



#theme-toggle{

    width:40px;
    height:40px;
    border-radius:50%;
    border:none;
    cursor:pointer;
    background:var(--card);
    color:var(--text);

}



.menu-btn{

    display:none;
    font-size:25px;
    cursor:pointer;

}




/* =========================
Hero Section
========================= */


.hero{

    min-height:fit-content;
    display:flex;
    align-items:center;
    padding-top:80px;

}



.hero-container{

    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:50px;

}



.hero-content{

    flex:1;

}



.welcome{

    color:var(--primary);
    font-size:20px;

}



.hero-content h1{

    font-size:65px;
    line-height:1.2;
    margin:15px 0;

}



.hero-content h2{

    font-size:32px;
    margin-bottom:20px;

}



.typing{

    color:var(--secondary);

}



.hero-content p{

    color:var(--gray);
    line-height:1.8;
    max-width:600px;

}




.hero-buttons{

    display:flex;
    gap:20px;
    margin-top:30px;

}




.btn{

    padding:14px 35px;
    background:linear-gradient(45deg,var(--primary),var(--secondary));
    border-radius:50px;
    font-weight:600;
    display:inline-block;
    transition:.3s;

}



.btn:hover{

    transform:translateY(-5px);

}



.outline{

    background:transparent;
    border:2px solid var(--primary);

}




.social-links{

    margin-top:35px;
    display:flex;
    gap:20px;

}



.social-links a{

    width:45px;
    height:45px;
    border-radius:50%;
    background:var(--card);
    display:flex;
    justify-content:center;
    align-items:center;
    font-size:20px;
    transition:.3s;

}



.social-links a:hover{

    background:var(--primary);
    transform:translateY(-5px);

}




/* Profile Image */


.hero-image{

    flex:1;
    display:flex;
    justify-content:center;

}



.image-box{

    width:350px;
    height:350px;
    padding:10px;
    border-radius:50%;
    background:linear-gradient(45deg,var(--primary),var(--secondary));

}



.image-box img{

    width:100%;
    height:100%;
    border-radius:50%;
    object-fit:cover;
    border:8px solid var(--bg);

}







/* =========================
Sections
========================= */


section{

    padding:100px 0;

}



.section-title{

    text-align:center;
    margin-bottom:px;

}



.section-title p{

    color:var(--primary);
    font-size:18px;

}



.section-title h2{

    font-size:40px;

}






/* =========================
About
========================= */


.about-card{

    background:var(--card);
    border:1px solid var(--border);
    padding:40px;
    border-radius:20px;
    text-align:center;

}



.about-card p{

    color:var(--gray);
    line-height:1.8;
    margin-bottom:30px;

}







/* =========================
Skills
========================= */


.skills-container{

    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
    gap:25px;

}



.skill-card{

    background:var(--card);
    padding:30px;
    border-radius:20px;
    text-align:center;
    border:1px solid var(--border);
    transition:.3s;

}



.skill-card:hover{

    transform:translateY(-10px);

}



.skill-card i{

    font-size:45px;
    color:var(--primary);
    margin-bottom:15px;

}



.skill-card h3{

    margin-bottom:20px;

}



.progress{

    width:100%;
    height:8px;
    background:#334155;
    border-radius:10px;

}



.progress span{

    display:block;
    height:100%;
    background:linear-gradient(90deg,var(--primary),var(--secondary));
    border-radius:10px;

}





/* =========================
Services
========================= */


.service-grid{

    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
    gap:30px;

}



.service-card{

    background:var(--card);
    padding:35px;
    text-align:center;
    border-radius:20px;
    border:1px solid var(--border);

}



.service-card i{

    font-size:40px;
    color:var(--primary);
    margin-bottom:20px;

}



.service-card p{

    color:var(--gray);
    margin-top:15px;

}






/* =========================
Statistics
========================= */


.stats{

    background:var(--card);

}



.stats-container{

    display:flex;
    justify-content:space-around;
    text-align:center;

}



.stats h2{

    color:var(--primary);
    font-size:45px;

}



.stats p{

    color:var(--gray);

}






/* =========================
CTA
========================= */


.cta{

    text-align:center;

}



.cta h2{

    font-size:40px;

}



.cta p{

    color:var(--gray);
    margin:20px;

}





/* Footer */


footer{

    background:#020617;
    padding:30px;
    text-align:center;
    color:#94a3b8;

}
/* Projects */

.project-grid{

display:grid;
grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
gap:30px;

}


.project-card{

background:var(--card);
border-radius:20px;
overflow:hidden;
border:1px solid var(--border);
transition:.4s;

}


.project-card img{

width:100%;
height:220px;
object-fit:cover;

}


.project-content{

padding:25px;

}


.project-content h3{

color:var(--primary);
margin-bottom:15px;

}


.project-content p{

color:var(--gray);
line-height:1.7;

}


.tags{

margin:20px 0;
display:flex;
gap:10px;
flex-wrap:wrap;

}


.tags span{

background:rgba(37,99,235,.15);
color:var(--secondary);
padding:5px 15px;
border-radius:20px;
font-size:14px;

}



.project-links{

display:flex;
gap:10px;

}



.project-links .btn{

padding:10px 20px;

}




.filter-buttons{

text-align:center;
margin-bottom:40px;

}



.filter{

padding:10px 25px;
border:none;
border-radius:30px;
margin:5px;
cursor:pointer;
background:var(--card);
color:var(--text);

}


.filter.active,
.filter:hover{

background:var(--primary);

}
/* Certificates */


certificate-grid{

display:grid;
grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
gap:30px;

}



.certificate-grid{

display:grid;
grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
gap:30px;

}



.certificate-card{

background:var(--card);
border-radius:20px;
overflow:hidden;
border:1px solid var(--border);
transition:.3s;

}



.certificate-card:hover{

transform:translateY(-10px);

}



.certificate-card img{

width:100%;
height:220px;
object-fit:cover;

}



.certificate-card div{

padding:25px;

}



.certificate-card h3{

color:var(--primary);
margin-bottom:15px;

}



.certificate-card p{

color:var(--gray);
margin-bottom:20px;

}
/* Contact */


.contact-container{

display:grid;
grid-template-columns:1fr 1fr;
gap:40px;

}



.contact-info{

display:flex;
flex-direction:column;
gap:20px;

}



.contact-form{

background:var(--card);
padding:35px;
border-radius:20px;
border:1px solid var(--border);

}



.contact-form input,
.contact-form textarea{


width:100%;
padding:15px;
margin-bottom:20px;
border:none;
outline:none;
border-radius:10px;
background:#1e293b;
color:white;
font-size:16px;

}



.contact-form textarea{

resize:none;

}



.contact-form input:focus,
.contact-form textarea:focus{

border:1px solid var(--primary);

}
/* Resume */


.resume-container{

text-align:center;

}



.resume-container>.btn{

margin-bottom:50px;

}



.timeline{

background:var(--card);
padding:35px;
border-radius:20px;
margin-bottom:30px;
border:1px solid var(--border);
text-align:left;

}



.timeline h2{

color:var(--primary);
margin-bottom:30px;

}



.timeline-item{

border-left:3px solid var(--primary);
padding-left:25px;
margin-bottom:30px;

}



.timeline-item span{

color:var(--secondary);
font-weight:600;

}



.timeline-item h3{

margin:10px 0;

}



.timeline-item p{

color:var(--gray);
line-height:1.7;

}




.skill-list{

display:flex;
flex-wrap:wrap;
gap:15px;

}



.skill-list span{

background:rgba(37,99,235,.15);
padding:10px 20px;
border-radius:30px;
color:var(--secondary);

}
/* Back To Top */


#topBtn{

position:fixed;

bottom:30px;

right:30px;

width:50px;

height:50px;

border:none;

border-radius:50%;

background:var(--primary);

color:white;

font-size:20px;

cursor:pointer;

display:none;

z-index:999;

}


#topBtn:hover{

transform:translateY(-5px);

}
````

## `css/responsive.css`

````css
/* =========================
   Large Tablets
========================= */

@media(max-width:1100px){

.hero-container{

    flex-direction:column-reverse;
    text-align:center;

}


.hero-content p{

    margin:auto;

}


.hero-buttons{

    justify-content:center;

}


.social-links{

    justify-content:center;

}


.hero-image{

    margin-top:40px;

}


.hero-content h1{

    font-size:55px;

}



}





/* =========================
   Tablets
========================= */


@media(max-width:900px){


.nav-links{

    position:fixed;
    top:80px;
    right:-100%;
    width:280px;
    height:calc(100vh - 80px);
    background:var(--card);
    flex-direction:column;
    padding:40px;
    transition:.4s;
    gap:25px;

}



.nav-links.active{

    right:0;

}



.menu-btn{

    display:block;

}



.hero-content h1{

    font-size:45px;

}



.hero-content h2{

    font-size:26px;

}



.image-box{

    width:300px;
    height:300px;

}



.stats-container{

    flex-direction:column;
    gap:40px;

}


}







/* =========================
   Mobile Devices
========================= */


@media(max-width:600px){



.container{

    width:92%;

}



.logo{

    font-size:25px;

}



.hero{

    padding-top:100px;

}



.hero-content h1{

    font-size:38px;

}



.hero-content h2{

    font-size:22px;

}



.hero-content p{

    font-size:15px;

}



.hero-buttons{

    flex-direction:column;

}



.btn{

    width:100%;
    text-align:center;

}



.image-box{

    width:230px;
    height:230px;

}



.section-title h2{

    font-size:32px;

}



.about-card{

    padding:25px;

}



.skills-container{

    grid-template-columns:1fr;

}



.service-grid{

    grid-template-columns:1fr;

}



.stats h2{

    font-size:38px;

}



.cta h2{

    font-size:32px;

}



.social-links a{

    width:40px;
    height:40px;

}



}







/* =========================
   Small Phones
========================= */


@media(max-width:400px){


.hero-content h1{

    font-size:32px;

}


.image-box{

    width:200px;
    height:200px;

}



.navbar{

    height:70px;

}



}
@media(max-width:800px){


.contact-container{

grid-template-columns:1fr;

}


}
````

## `css/animation.css`

````css
/* =========================
   Page Animations
========================= */


/* Loader Animation */

.loader-circle{

    animation:
    spin 1s linear infinite;

}



@keyframes spin{

    from{

        transform:rotate(0deg);

    }

    to{

        transform:rotate(360deg);

    }

}





/* Hero Text Animation */


.hero-content{

    animation:fadeLeft 1s ease forwards;

}



.hero-image{

    animation:fadeRight 1s ease forwards;

}



@keyframes fadeLeft{

    from{

        opacity:0;
        transform:translateX(-50px);

    }

    to{

        opacity:1;
        transform:translateX(0);

    }

}





@keyframes fadeRight{

    from{

        opacity:0;
        transform:translateX(50px);

    }

    to{

        opacity:1;
        transform:translateX(0);

    }

}







/* Profile Floating Effect */


.image-box{

    animation:floatImage 4s ease-in-out infinite;

}



@keyframes floatImage{

    0%{

        transform:translateY(0);

    }


    50%{

        transform:translateY(-20px);

    }


    100%{

        transform:translateY(0);

    }

}







/* Button Animation */


.btn{

    position:relative;
    overflow:hidden;

}



.btn::before{

    content:"";

    position:absolute;

    width:0;
    height:100%;

    top:0;
    left:0;

    background:rgba(255,255,255,.2);

    transition:.4s;

}



.btn:hover::before{

    width:100%;

}







/* Card Hover */


.skill-card,
.service-card,
.project-card{

    transition:.4s;

}



.skill-card:hover,
.service-card:hover,
.project-card:hover{

    transform:translateY(-12px);

    box-shadow:
    0 20px 40px rgba(0,0,0,.3);

}







/* Scroll Reveal */


.reveal{

    opacity:0;

    transform:translateY(50px);

    transition:1s;

}



.reveal.active{

    opacity:1;

    transform:translateY(0);

}







/* Gradient Animation */


.logo span, .typing{

    background:
    linear-gradient(
    90deg,
    #2563eb,
    #38bdf8,
    #2563eb
    );


    background-size:200%;

    -webkit-background-clip:text;

    color:transparent;

    animation:
    gradientMove 3s infinite linear;

}



@keyframes gradientMove{


    from{

        background-position:0%;

    }


    to{

        background-position:200%;

    }

}







/* Social Icon Animation */


.social-links a:hover i{

    animation:
    iconBounce .5s;

}



@keyframes iconBounce{


    0%{

        transform:scale(1);

    }


    50%{

        transform:scale(1.3);

    }


    100%{

        transform:scale(1);

    }

}







/* Section Title Animation */


.section-title h2{

    animation:
    titleMove .8s ease;

}



@keyframes titleMove{


    from{

        opacity:0;

        transform:translateY(20px);

    }


    to{

        opacity:1;

        transform:translateY(0);

    }

}
````

## `css/theme-refresh.css`

````css

/* ==========================================================
   ALazar Portfolio — refreshed visual system
   Palette: burgundy, warm peach-white, soft rose and charcoal
========================================================== */
:root {
  color-scheme: light;
  --primary: #741A2F;
  --primary-dark: #541020;
  --secondary: #D98C72;
  --accent: #FFC6A8;
  --bg: #FFF7F2;
  --card: #FFFFFF;
  --text: #35121C;
  --gray: #76545B;
  --border: #F0D8CE;
  --surface-soft: #FFE6DA;
  --shadow: 0 18px 50px rgba(0, 70, 67, .09);
  --header-bg: rgba(240, 237, 229, .88);
  --field-bg: #fffefa;
}
body.dark-mode {
  color-scheme: dark;
  --primary: #83b9ad;
  --primary-dark: #a9d4ca;
  --secondary: #d2a85d;
  --accent: #e5c27d;
  --bg: #102321;
  --card: #18312e;
  --text: #FFF7F2;
  --gray: #b4c5bf;
  --border: #2b4944;
  --surface-soft: #203c37;
  --shadow: 0 18px 50px rgba(0, 0, 0, .22);
  --header-bg: rgba(16, 35, 33, .9);
  --field-bg: #122925;
}
html { scroll-behavior: smooth; scroll-padding-top: 100px; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Poppins', sans-serif;
  line-height: 1.7;
  transition: background .25s ease, color .25s ease;
}
::selection { background: var(--primary); color: var(--bg); }
.container { width: min(1120px, 90%); }
section { padding: 88px 0; }
header {
  background: var(--header-bg);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}
.navbar { min-height: 78px; height: auto; gap: 24px; }
.logo { color: var(--text); font-size: 1.65rem; letter-spacing: -.06em; }
.logo span { color: var(--primary); }
.nav-links { align-items: center; gap: clamp(12px, 2vw, 26px); }
.nav-links a {
  color: var(--gray);
  font-size: .88rem;
  font-weight: 600;
  padding: 9px 0;
  position: relative;
  transition: color .2s ease;
}
.nav-links a::after {
  content: ""; position: absolute; left: 0; bottom: 0;
  width: 0; height: 2px; border-radius: 2px;
  background: var(--primary); transition: width .25s ease;
}
.nav-links a:hover, .nav-links .active { color: var(--primary); }
.nav-links a:hover::after, .nav-links .active::after { width: 100%; }
.nav-buttons { gap: 12px; }
#theme-toggle, .menu-btn {
  width: 42px; height: 42px; display: inline-flex;
  align-items: center; justify-content: center;
  border: 1px solid var(--border); border-radius: 50%;
  background: var(--card); color: var(--text);
  transition: transform .2s ease, border-color .2s ease;
}
#theme-toggle:hover { transform: rotate(-8deg); border-color: var(--primary); }
.menu-btn { display: none; cursor: pointer; font-size: 1rem; }
.hero { min-height: 82vh; padding-top: 130px; padding-bottom: 70px; }
.hero-container { gap: clamp(36px, 7vw, 88px); }
.hero-content { animation: fadeLeft .7s ease both; }
.welcome, .section-title > p {
  color: var(--primary); font-size: .82rem; font-weight: 700;
  letter-spacing: .16em; text-transform: uppercase;
}
.hero-content h1 {
  font-size: clamp(2.7rem, 5.4vw, 4.65rem);
  line-height: 1.12; letter-spacing: -.06em; margin: 12px 0 18px;
}
.hero-content h2 { font-size: clamp(1.3rem, 2.8vw, 2rem); line-height: 1.4; margin-bottom: 20px; }
.typing { color: var(--primary); font-weight: 700; }
.hero-content p { color: var(--gray); font-size: 1rem; line-height: 1.9; }
.hero-image { animation: fadeRight .7s ease both; }
.image-box {
  width: clamp(250px, 30vw, 365px); height: clamp(250px, 30vw, 365px);
  padding: 8px; border-radius: 28% 72% 58% 42% / 42% 39% 61% 58%;
  background: linear-gradient(140deg, var(--primary), var(--secondary));
  box-shadow: 0 25px 65px rgba(0, 70, 67, .2);
}
.image-box img {
  border-radius: inherit; border: 5px solid var(--bg); object-position: center;
}
.hero-buttons { gap: 14px; flex-wrap: wrap; }
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 9px;
  padding: 13px 24px; border-radius: 999px;
  background: var(--primary); color: #fff !important;
  border: 1px solid var(--primary); font-size: .9rem; font-weight: 700;
  box-shadow: 0 9px 22px rgba(0, 70, 67, .13);
  transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
}
.btn:hover { background: var(--primary-dark); transform: translateY(-3px); box-shadow: 0 14px 26px rgba(0, 70, 67, .2); }
.btn.outline, .outline {
  background: transparent; color: var(--primary) !important;
  border: 1px solid var(--primary); box-shadow: none;
}
.btn.outline:hover { background: var(--surface-soft); }
.social-links { gap: 12px; margin-top: 28px; }
.social-links a {
  width: 42px; height: 42px; background: var(--card);
  border: 1px solid var(--border); color: var(--primary); font-size: 1rem;
}
.social-links a:hover { background: var(--primary); color: white; }
.section-title { margin-bottom: 42px; }
.section-title > p { margin-bottom: 6px; }
.section-title h2 { font-size: clamp(1.9rem, 3vw, 2.7rem); letter-spacing: -.04em; line-height: 1.25; }
.about-card, .skill-card, .service-card, .project-card,
.certificate-card, .timeline, .contact-form {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 20px; box-shadow: var(--shadow);
}
.about-card { padding: clamp(24px, 4vw, 42px); }
.about-card p, .service-card p, .project-content p,
.certificate-card p, .timeline-item p, .about-content p {
  color: var(--gray); line-height: 1.85;
}
.skill-card, .service-card { padding: 28px; }
.skill-card i, .service-card i { color: var(--primary); }
.progress { background: var(--surface-soft); overflow: hidden; }
.progress span { background: linear-gradient(90deg, var(--primary), var(--secondary)); }
.stats { background: var(--surface-soft); border-block: 1px solid var(--border); }
.stats h2 { color: var(--primary); }
.cta {
  margin: 20px auto; width: min(1120px, 90%);
  border: 1px solid var(--border); border-radius: 28px;
  background: var(--surface-soft); padding: 60px 24px;
}
.cta h2 { letter-spacing: -.04em; }
footer {
  background: var(--primary-dark); color: #FFF7F2;
  padding: 28px 18px; font-size: .86rem; text-align: center;
}
footer p { margin: 0; }
.small-hero { min-height: 300px; padding: 145px 0 30px; }
.small-hero .section-title { margin-bottom: 0; }
.about-page { min-height: 70vh; padding-top: 140px; }
.about { display: grid; grid-template-columns: .8fr 1.2fr; align-items: center; gap: 60px; }
.about-image { display: flex; justify-content: center; }
.about-content h1 { font-size: clamp(2.2rem, 4vw, 3.2rem); line-height: 1.2; letter-spacing: -.05em; margin: 8px 0 20px; }
.about-content p { margin-bottom: 16px; }
.project-grid, .certificate-grid {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px;
}
.project-card, .certificate-card { overflow: hidden; transition: transform .25s ease, box-shadow .25s ease; }
.project-card:hover, .certificate-card:hover { transform: translateY(-6px); box-shadow: 0 22px 55px rgba(0, 70, 67, .15); }
.project-card img, .certificate-card img {
  width: 100%; height: 230px; display: block; object-fit: cover;
  background: var(--surface-soft); border-bottom: 1px solid var(--border);
}
.project-content, .certificate-card > div { padding: 25px; }
.project-content h3, .certificate-card h3 { color: var(--text); font-size: 1.15rem; margin-bottom: 10px; }
.tags { gap: 8px; margin: 16px 0 20px; }
.tags span, .skill-list span {
  background: var(--surface-soft); color: var(--primary);
  border: 1px solid var(--border); padding: 6px 12px;
  border-radius: 999px; font-size: .78rem; font-weight: 600;
}
.project-links { flex-wrap: wrap; }
.project-links .btn { padding: 10px 17px; font-size: .82rem; }
.filter-buttons { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 34px; }
.filter {
  padding: 9px 20px; border: 1px solid var(--border); border-radius: 999px;
  cursor: pointer; background: var(--card); color: var(--gray);
  font: inherit; font-size: .85rem; font-weight: 600; transition: all .2s ease;
}
.filter.active, .filter:hover { background: var(--primary); border-color: var(--primary); color: #fff; }
.certificate-card .btn { margin-top: 6px; }
.contact-container { align-items: start; }
.contact-info .service-card { text-align: left; display: grid; grid-template-columns: 42px 1fr; column-gap: 14px; padding: 23px; }
.contact-info .service-card i { grid-row: span 2; margin: 4px 0 0; font-size: 1.35rem; }
.contact-info .service-card h3 { margin: 0; }
.contact-info .service-card p { margin-top: 2px; overflow-wrap: anywhere; }
.contact-form { padding: clamp(22px, 4vw, 38px); }
.contact-form input, .contact-form textarea {
  width: 100%; padding: 14px 16px; margin-bottom: 16px;
  border: 1px solid var(--border); border-radius: 12px;
  background: var(--field-bg); color: var(--text); font: inherit;
  outline: none; transition: border-color .2s ease, box-shadow .2s ease;
}
.contact-form input::placeholder, .contact-form textarea::placeholder { color: var(--gray); opacity: .8; }
.contact-form input:focus, .contact-form textarea:focus {
  border-color: var(--primary); box-shadow: 0 0 0 3px rgba(0, 70, 67, .1);
}
.contact-form textarea { resize: vertical; min-height: 150px; }
.contact-form .btn { cursor: pointer; }
.resume-container { text-align: left; }
.resume-container > .btn { margin: 0 0 28px; }
.timeline { padding: clamp(24px, 4vw, 36px); margin-bottom: 24px; }
.timeline h2 { color: var(--primary); margin-bottom: 25px; font-size: 1.35rem; }
.timeline-item { border-left: 2px solid var(--secondary); padding: 0 0 3px 22px; position: relative; }
.timeline-item::before {
  content: ""; position: absolute; left: -7px; top: 6px; width: 10px; height: 10px;
  border-radius: 50%; background: var(--primary); border: 2px solid var(--card);
}
.timeline-item span { color: var(--primary); font-size: .83rem; font-weight: 700; }
.timeline-item h3 { margin: 6px 0; }
.skill-list { gap: 10px; }
#topBtn {
  width: 44px; height: 44px; right: 22px; bottom: 22px;
  border: 0; border-radius: 50%; background: var(--primary); color: #fff;
  box-shadow: var(--shadow); transition: transform .2s ease;
}
#topBtn:hover { transform: translateY(-4px); }
.loader { background: var(--bg); }
.loader-circle { border-color: var(--border); border-top-color: var(--primary); }
:focus-visible { outline: 3px solid var(--secondary); outline-offset: 3px; }
@media (max-width: 900px) {
  .nav-links {
    top: 78px; right: -110%; width: min(320px, 86vw); height: calc(100dvh - 78px);
    padding: 30px; background: var(--card); border-left: 1px solid var(--border);
    box-shadow: var(--shadow); align-items: stretch; gap: 10px;
  }
  .nav-links a { display: block; padding: 10px 0; }
  .menu-btn { display: inline-flex; }
  .about { grid-template-columns: 1fr; gap: 35px; }
  .about-image { order: 0; }
  .about-content { text-align: center; }
  .project-grid, .certificate-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  section { padding: 65px 0; }
  .container { width: 91%; }
  .navbar { min-height: 70px; }
  .nav-links { top: 70px; height: calc(100dvh - 70px); }
  .logo { font-size: 1.45rem; }
  .hero { min-height: auto; padding-top: 115px; padding-bottom: 65px; }
  .hero-container { flex-direction: column-reverse; text-align: center; gap: 32px; }
  .hero-content h1 { font-size: clamp(2.4rem, 11vw, 3.3rem); }
  .hero-content h2 { font-size: 1.35rem; }
  .hero-content p { font-size: .94rem; }
  .hero-buttons, .social-links { justify-content: center; }
  .hero-buttons { flex-direction: row; }
  .hero-buttons .btn { width: auto; }
  .image-box { width: min(68vw, 270px); height: min(68vw, 270px); }
  .section-title { margin-bottom: 30px; }
  .section-title h2 { font-size: 2rem; }
  .small-hero { min-height: 245px; padding: 120px 0 25px; }
  .project-grid, .certificate-grid, .contact-container { grid-template-columns: 1fr; }
  .project-card img, .certificate-card img { height: 205px; }
  .stats-container { flex-direction: row; flex-wrap: wrap; gap: 22px; }
  .stats-container > div { flex: 1 1 40%; }
  .cta { padding: 42px 20px; }
  .cta h2 { font-size: 1.8rem; }
  .contact-form .btn { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important; animation-iteration-count: 1 !important;
    transition-duration: .01ms !important; scroll-behavior: auto !important;
  }
}

/* Final overrides: keep animated details aligned with the new palette */
.logo span, .typing {
  background: none;
  -webkit-background-clip: initial;
  color: var(--primary);
  animation: none;
}
.loader { opacity: 1; visibility: visible; transition: opacity .3s ease, visibility .3s ease; }
.loader.loader-hidden { opacity: 0; visibility: hidden; pointer-events: none; }
.reveal { opacity: 0; transform: translateY(18px); transition: opacity .55s ease, transform .55s ease; }
.reveal.active { opacity: 1; transform: translateY(0); }
.project-card[hidden] { display: none !important; }
@media (prefers-reduced-motion: reduce) {
  .reveal, .reveal.active { opacity: 1; transform: none; }
}
````

## `js/script.js`

````javascript
/* Shared interactions: navigation, loading, reveal, back-to-top */
(() => {
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");

  const closeMenu = () => {
    navLinks?.classList.remove("active");
    menuBtn?.setAttribute("aria-expanded", "false");
    menuBtn?.setAttribute("aria-label", "Open navigation menu");
    const icon = menuBtn?.querySelector("i");
    icon?.classList.remove("fa-xmark");
    icon?.classList.add("fa-bars");
  };

  menuBtn?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("active") ?? false;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    const icon = menuBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-xmark", isOpen);
    }
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");
    if (loader) {
      loader.classList.add("loader-hidden");
      window.setTimeout(() => loader.remove(), 350);
    }
  });

  const revealElements = document.querySelectorAll(
    ".skill-card, .service-card, .about-card, .project-card, .certificate-card, .timeline"
  );
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal", "active");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("active"));
  }

  const topBtn = document.getElementById("topBtn");
  const updateTopButton = () => {
    if (topBtn) topBtn.style.display = window.scrollY > 450 ? "inline-flex" : "none";
  };
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();

  topBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
````

## `js/darkmode.js`

````javascript
/* Light/dark theme toggle with preference persistence */
(() => {
  const themeButton = document.getElementById("theme-toggle");
  const body = document.body;
  if (!themeButton) return;

  let savedTheme = null;
  try { savedTheme = localStorage.getItem("alazar-portfolio-theme"); } catch (_) {}
  if (savedTheme === "dark") body.classList.add("dark-mode");

  const updateIcon = () => {
    const icon = themeButton.querySelector("i");
    if (!icon) return;
    const isDark = body.classList.contains("dark-mode");
    icon.classList.toggle("fa-sun", isDark);
    icon.classList.toggle("fa-moon", !isDark);
    themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    themeButton.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
  };
  updateIcon();

  themeButton.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    try {
      localStorage.setItem(
        "alazar-portfolio-theme",
        body.classList.contains("dark-mode") ? "dark" : "light"
      );
    } catch (_) {}
    updateIcon();
  });
})();
````

## `js/typing.js`

````javascript
/* Typewriter headline animation */
(() => {
  const element = document.querySelector(".typing");
  if (!element) return;

  const words = ["Web Developer", "Frontend Developer", "PHP Developer", "UI Designer"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    element.textContent = words[0];
    return;
  }

  let wordIndex = 0, charIndex = 0, deleting = false;
  const typeEffect = () => {
    const word = words[wordIndex];
    element.textContent = word.substring(0, charIndex);

    if (!deleting && charIndex < word.length) {
      charIndex++;
      window.setTimeout(typeEffect, 95);
    } else if (!deleting) {
      deleting = true;
      window.setTimeout(typeEffect, 1300);
    } else if (charIndex > 0) {
      charIndex--;
      window.setTimeout(typeEffect, 45);
    } else {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      window.setTimeout(typeEffect, 250);
    }
  };
  typeEffect();
})();
````

## `js/filter.js`

````javascript
/* Accessible project category filter */
(() => {
  const buttons = [...document.querySelectorAll(".filter")];
  const projects = [...document.querySelectorAll(".project-card")];
  if (!buttons.length || !projects.length) return;

  buttons.forEach(button => {
    button.setAttribute("aria-pressed", button.classList.contains("active") ? "true" : "false");
    button.addEventListener("click", () => {
      buttons.forEach(item => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      const filter = button.dataset.filter || "all";
      projects.forEach(project => {
        const matches = filter === "all" || project.dataset.category === filter;
        project.hidden = !matches;
        project.setAttribute("aria-hidden", String(!matches));
      });
    });
  });
})();
````

## `php/contact.php`

````php
<?php
declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: ../contact.html');
    exit;
}

$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$subject = trim((string)($_POST['subject'] ?? ''));
$messoft rose = trim((string)($_POST['messoft rose'] ?? ''));

$recipient = 'alazar14311@gmail.com';

if ($name === '' || $subject === '' || $messoft rose === '' ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    $heading = 'Please check your messoft rose';
    $detail = 'Enter your name, a valid email address, a subject, and a messoft rose.';
    $back = '../contact.html';
} else {
    // Prevent newline/header injection in values used in mail headers.
    $safeSubject = str_replace(["\r", "\n"], ' ', $subject);
    $safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeEmail = filter_var($email, FILTER_SANITIZE_EMAIL);
    $safeMessoft rose = htmlspecialchars($messoft rose, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    $body = "Name: {$safeName}\nEmail: {$safeEmail}\n\nMessoft rose:\n{$safeMessoft rose}\n";
    $headers = "Reply-To: {$safeEmail}\r\nContent-Type: text/plain; charset=UTF-8";

    if (mail($recipient, $safeSubject, $body, $headers)) {
        $heading = 'Messoft rose sent';
        $detail = 'Thank you for reaching out. Your email has been submitted.';
        $back = '../index.html';
    } else {
        http_response_code(500);
        $heading = 'Messoft rose could not be sent';
        $detail = 'The server email service may not be configured. Please try again later.';
        $back = '../contact.html';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?php echo htmlspecialchars($heading, ENT_QUOTES, 'UTF-8'); ?> | Alazar</title>
  <style>
    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#FFF7F2;color:#35121C;font:16px/1.7 Arial,sans-serif}
    main{width:min(100%,560px);padding:40px;border:1px solid #F0D8CE;border-radius:22px;background:#FFFFFF;text-align:center;box-shadow:0 18px 50px #741A2F12}
    h1{color:#741A2F}p{color:#76545B}a{display:inline-block;margin-top:16px;padding:12px 22px;border-radius:30px;background:#741A2F;color:white;text-decoration:none;font-weight:bold}
  </style>
</head>
<body><main>
  <h1><?php echo htmlspecialchars($heading, ENT_QUOTES, 'UTF-8'); ?></h1>
  <p><?php echo htmlspecialchars($detail, ENT_QUOTES, 'UTF-8'); ?></p>
  <a href="<?php echo htmlspecialchars($back, ENT_QUOTES, 'UTF-8'); ?>">Back to website</a>
</main></body>
</html>
````


---

## Latest spacing adjustment

The active compact section-spacing overrides are at the bottom of `css/theme-refresh.css`. Current vertical section padding: 52px desktop, 44px medium screens, 36px mobile. Hero bottom padding and section-title margins are reduced too.
