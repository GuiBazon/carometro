CREATE DATABASE IF NOT EXISTS carometer;
USE carometer;

CREATE TABLE users (
    user_id CHAR(36) PRIMARY KEY, 
    user_cpf CHAR(11) UNIQUE NOT NULL,
    user_email VARCHAR(150) UNIQUE NOT NULL,
    user_password VARCHAR(255) NOT NULL,
    user_name VARCHAR(150) NOT NULL,
    user_type ENUM('admin', 'regular') NOT NULL DEFAULT 'regular',
    user_picture MEDIUMBLOB,
    first_login TINYINT NOT NULL DEFAULT 1,
    is_active TINYINT NOT NULL DEFAULT 1
);

CREATE TABLE courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(150) NOT NULL,
    is_active TINYINT NOT NULL DEFAULT 1
);

CREATE TABLE users_courses (
    users_courses INT AUTO_INCREMENT PRIMARY KEY,
    fk_user_id CHAR(36) NOT NULL,
    fk_course_id INT NOT NULL,
    FOREIGN KEY (fk_user_id) REFERENCES users(user_id),
    FOREIGN KEY (fk_course_id) REFERENCES courses(course_id)
);

CREATE TABLE classes (
    class_id INT AUTO_INCREMENT PRIMARY KEY,
    class_name CHAR(2) NOT NULL,
    is_active TINYINT NOT NULL DEFAULT 1,
    fk_course_id INT NOT NULL,
    FOREIGN KEY (fk_course_id) REFERENCES courses(course_id)
);

CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    student_cpf CHAR(11) NOT NULL UNIQUE,
    student_name VARCHAR(150) NOT NULL,
    student_picture MEDIUMBLOB,
    is_active TINYINT NOT NULL DEFAULT 1,
    fk_class_id INT NOT NULL,
    FOREIGN KEY (fk_class_id) REFERENCES classes(class_id)
);

CREATE TABLE incidents (
    incident_id INT AUTO_INCREMENT PRIMARY KEY,
    incident_type ENUM("Uniforme", "Celular", "Atraso", "Bullying", "Outros") NOT NULL,
    incident_description TEXT,
    incident_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fk_student_id INT NOT NULL,
    fk_user_id CHAR(36) NOT NULL,
    FOREIGN KEY (fk_student_id) REFERENCES students(student_id),
    FOREIGN KEY (fk_user_id) REFERENCES users(user_id)
);

CREATE TABLE system_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    table_name VARCHAR(50) NOT NULL, -- Ex: 'students', 'classes', 'incidents'
    action_type ENUM('INSERT', 'UPDATE', 'DELETE', 'REACTIVATE', 'RESET-PASSWORD') NOT NULL,
    target_id VARCHAR(50) NOT NULL, -- 50, aceita INT e UUID
    target_name VARCHAR(150) NOT NULL,
    fk_user_id CHAR(36), -- Quem fez a ação
    log_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (fk_user_id) REFERENCES users(user_id)
);

-- Insert primario:
-- password: admin
INSERT INTO users (user_id, user_cpf, user_email, user_password, user_name, user_type, first_login) values
("1c869085-e414-4b18-8f8f-1ca8181c1033", "12312312345", "admin@admin.com", "$2b$10$YS0iwI4iNnnmwyVy8WatdOEgOPWWohkEFixRvKfEKXYlE7OPLmgP.", "admin_first_user", "admin", 0);