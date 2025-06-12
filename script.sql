USE recrutementweb;
DROP DATABASE recrutementweb;
CREATE DATABASE recrutementweb;
USE recrutementweb;

CREATE TABLE OrganizationType
(
    label VARCHAR(30) PRIMARY KEY
);

CREATE TABLE Organization
(
    siren            VARCHAR(30) PRIMARY KEY,
    name             VARCHAR(50),
    headquarters     VARCHAR(100),
    typeOrganization VARCHAR(30) NOT NULL,
    CONSTRAINT FK_ORGANIZATION_TYPE FOREIGN KEY (typeOrganization) REFERENCES OrganizationType (label)
);

CREATE TABLE Person
(
    idPerson  INTEGER PRIMARY KEY AUTO_INCREMENT,
    firstName VARCHAR(30),
    lastName  VARCHAR(30)
);

CREATE TABLE User
(
    idPerson  INTEGER PRIMARY KEY,
    email     VARCHAR(50) NOT NULL UNIQUE,
    password  VARCHAR(1000) NOT NULL,
    createdAt TIMESTAMP   NOT NULL,
    status    ENUM ('actif', 'inactif'),
    userType  ENUM ('candidate', 'recruiter', 'administrator') NOT NULL,
    siren     VARCHAR(30),
    phoneNumber VARCHAR(10),

    CONSTRAINT FK_USER_AFFECTED_SIREN FOREIGN KEY (siren) REFERENCES Organization (siren),
    CONSTRAINT CK_RECRUITER_SIREN CHECK((userType = 'recruiter' AND siren IS NOT NULL) OR (userType <> 'recruiter' AND siren IS NULL))
);

CREATE TABLE OrganizationRequest
(
    idRequest    INTEGER PRIMARY KEY AUTO_INCREMENT,
    idRecruiter       INTEGER,
    siren        VARCHAR(30) UNIQUE NOT NULL,
    name         VARCHAR(50),
    headquarters VARCHAR(100),
    typeOrganization VARCHAR(30),
    status          ENUM('Refuser', 'En attente', 'Accepter'),

    CONSTRAINT FK_ORGANIZATION_REQUEST_USER_ID FOREIGN KEY (idRecruiter) REFERENCES User (idPerson) ON DELETE CASCADE,
    CONSTRAINT FK_ORGANIZATION_REQUEST_ORGANIZATION_TYPE FOREIGN KEY (typeOrganization) REFERENCES OrganizationType (label)
);

CREATE TABLE JoinOrganizationRequest
(
    idRequest   INTEGER PRIMARY KEY AUTO_INCREMENT,
    idUser      INTEGER,
    siren       VARCHAR(50),
    status      ENUM('Refuser', 'En attente', 'Accepter'),

    CONSTRAINT FK_JOIN_ORGANIZATION_REQUEST_USER_ID FOREIGN KEY (idUser) REFERENCES User (idPerson) ON DELETE CASCADE,
    CONSTRAINT FK_JOIN_ORGANIZATION_REQUEST_SIREN FOREIGN KEY (siren) REFERENCES Organization (siren)
);

CREATE TABLE Admin
(
    idAdmin INTEGER PRIMARY KEY,

    CONSTRAINT FK_ADMIN_ID FOREIGN KEY (idAdmin) REFERENCES User (idPerson)
);

CREATE TABLE JobType
(
    label VARCHAR(30) PRIMARY KEY
);

CREATE TABLE EmploymentStatus
(
    label VARCHAR(30) PRIMARY KEY
);

CREATE TABLE JobDescription
(
    id               INTEGER PRIMARY KEY AUTO_INCREMENT,
    siren            VARCHAR(30) NOT NULL,
    jobName          VARCHAR(50),
    jobType          VARCHAR(30) NOT NULL,
    employmentStatus VARCHAR(30) NOT NULL,
    idManager        INTEGER     NOT NULL,
    workSchedule     VARCHAR(50),
    jobDescription   TEXT,
    missions         TEXT,
    salaryRange      INTEGER,
    salaryPerPeriod  ENUM('Année', 'Mois', 'Jour', 'Heure'),
    salaryUnit       ENUM('Euros', 'Dollars', 'Yuan', 'Yen'),

    CONSTRAINT FK_JOB_DESCRIPTION_SIREN FOREIGN KEY (siren) REFERENCES Organization (siren),
    CONSTRAINT FK_JOB_DESCRIPTION_TYPE FOREIGN KEY (jobType) REFERENCES JobType (label),
    CONSTRAINT FK_JOB_DESCRIPTION_STATUS FOREIGN KEY (employmentStatus) REFERENCES EmploymentStatus (label),
    CONSTRAINT FK_JOB_DESCRIPTION_ID_MANAGER FOREIGN KEY (idManager) REFERENCES Person (idPerson)
);

CREATE TABLE Offer
(
    num            INTEGER PRIMARY KEY AUTO_INCREMENT,
    jobId          INTEGER NOT NULL,
    status         ENUM ('non publiée', 'publiée', 'expirée'),
    validDate      TIMESTAMP,
    publishedDate  TIMESTAMP,
    additionalInfo TEXT,

    CONSTRAINT FK_OFFER FOREIGN KEY (jobId) REFERENCES JobDescription (id),
    CONSTRAINT  CHECK_PUBLISHED_AND_VALIDATE_DATE CHECK ( validDate > publishedDate)
);

CREATE TABLE JobApplication
(
    dateApplication TIMESTAMP,
    offerNum        INTEGER NOT NULL,
    idPerson        INTEGER NOT NULL,
    PRIMARY KEY (offerNum, idPerson),

    CONSTRAINT FK_JOB_APPLICATION_OFFER_NUM FOREIGN KEY (offerNum) REFERENCES Offer (num),
    CONSTRAINT FK_JOB_APPLICATION_PERSON_ID FOREIGN KEY (idPerson) REFERENCES User (idPerson)
);

CREATE TABLE RequiredDocument (
    id             INTEGER PRIMARY KEY AUTO_INCREMENT,
    jobId          INTEGER,
    documentName   ENUM('CV', 'Lettre de motivation', 'Pièce d''identité') NOT NULL,

    CONSTRAINT FK_OFFER_NUM FOREIGN KEY (jobId) REFERENCES JobDescription (id)
);

CREATE TABLE Attachment
(
    attachedFilePath VARCHAR(760),
    offerNum         INTEGER NOT NULL,
    idPerson         INTEGER NOT NULL,
    dateApplication  DATETIME,

    PRIMARY KEY (attachedFilePath, offerNum, idPerson),
    CONSTRAINT FK_ATTACHMENT_OFFER_NUM FOREIGN KEY (offerNum) REFERENCES Offer (num),
    CONSTRAINT FK_ATTACHMENT_PERSON_ID FOREIGN KEY (idPerson) REFERENCES User (idPerson)
);

INSERT INTO OrganizationType
VALUES ('SARL'),
       ('Association'),
       ('EURL'),
       ('SASU');

INSERT INTO Organization
VALUES ('000 0000 10000 0000', 'AnxianCorp', '18 rue de la richesse, 75016 Paris', 'SARL'),
       ('000 0110 00000 0000', 'StevenCorp', '25 avenue du A en AI16', 'Association'),
       ('000 1100 10000 0000', 'MariusCorp', '31 boulevard des 40%', 'EURL');

INSERT INTO Person
VALUES (1, 'Anxian', 'Zhang'),
       (2, 'Steven', 'Tea'),
       (3, 'Marius', 'Soltane'),
       (4, 'Ahmad', 'El Hajj'),
       (5, 'Lounis', 'Ahmed'),
       (6, 'Aziz', 'Moukrim');

-- moukrim: Alo_Dem0cr@tie
INSERT INTO User
VALUES (1, 'zhang@gmail.com', '$2a$12$Ocoqt7speoZzjAfZdhV1JeQk24OOnUZkLlj1d.enC5Ot7lJKT.QXO', NOW(), 'inactif', 'administrator', NULL, '0102030405'),
       (2, 'tea@gmail.com', '$2a$12$.SBmZYo11lLFLLYjsHQyX.07Bvy1uPiqG/m3MzjhA4rtk4QH/nh66', NOW(), 'actif', 'administrator', NULL, NULL),
       (3, 'soltan@gmail.com', '$2a$12$aChsMlgaNw4sJqV.wAE8ZuZ6C6jOLr6sHpW6PCqXCU/vhDU.DoX7.', NOW(), 'actif', 'recruiter', '000 1100 10000 0000', '0102030405'),
       (4, 'elHajj@gmail.com', '$2a$12$92M5FfdEt4Jwy4/CgCe/keqJR/WWm7jLht66oyjX4dPpbfb7nTQtG', NOW(), 'actif', 'candidate', NULL, '0102030405'),
       (5, 'lounis@gmail.com', '$2a$12$CcLsvQ9maLeyOVoYqtZopuai6bSCLNN.bF8I6pwNF5pneDOWvGkBy', NOW(), 'actif', 'recruiter', '000 0110 00000 0000', NULL),
       (6, 'moukrim@gmail.com', '$2a$12$KTnK4SyldZUA/x3KXj2Eq.SGkoCTzfs03VVdW4bupLCKL6WlaliY6', NOW(), 'actif', 'candidate', null, '0108830405') ;

INSERT INTO Admin
VALUES (1),
       (2);

INSERT INTO JobType
VALUES ('Informatique'),
       ('Ingénierie'),
       ('Statistique'),
       ('Cyber sécurité'),
       ('Intelligence Artificielle');

INSERT INTO EmploymentStatus
VALUES ('Cadre'),
       ('CDD'),
       ('Temps partiel'),
       ('Stage'),
       ('Alternant');

INSERT INTO JobDescription
VALUES (1, '000 0000 10000 0000', 'Développeur', 'Informatique', 'CDD', 1, '50h/semaine, 0 jour télétravail',
        'Un bon travail si vous cherchez de l expérience', 'Savoir faire du HTML / CSS, JS front / back, React', 1000, 'Mois', 'Euros'),
       (2, '000 0000 10000 0000', 'Ingénieur informatique', 'Ingénierie', 'Cadre', 1, '75h/semaine, 0 jour télétravail',
        'Vous voulez beaucoup de money? Cest ICI quil faut venir!!!', 'Savoir faire du HTML / CSS, JS front / back, React', 10, 'Heure', 'Euros'),
       (3, '000 0000 10000 0000', 'Consultant', 'Cyber sécurité', 'Stage', 1, '20h/semaine',
        'Des gens malhonnetes veulent faire couler notre entreprise CYBERSECU VENEZ!!!!', 'Savoir faire du HTML / CSS, JS front / back, React', 1234, 'Mois', 'Euros'),
       (4, '000 0110 00000 0000', 'Concepteur développeur', 'Informatique', 'Stage', 2,
        '45h/semaine, 3 jour télétravail', 'Un bon travail si vous cherchez de l expérience', 'Savoir faire du HTML / CSS, JS front / back, React', 0, 'Mois', 'Euros'),
       (5, '000 0110 00000 0000', 'Architecte', 'Ingénierie', 'Cadre', 2, '80h/semaine, 5 jour télétravail',
        'Un bon travail si vous cherchez de l expérience', 'Savoir faire du HTML / CSS, JS front / back, React', 9999, 'Mois', 'Euros'),
       (6, '000 0110 00000 0000', 'Data Analyste', 'Intelligence Artificielle', 'CDD', 2,
        '40h/semaine, 3 jour télétravail', 'Un bon travail si vous cherchez de l expérience', 'Savoir faire du HTML / CSS, JS front / back, React', 4444, 'Mois', 'Euros'),
       (7, '000 1100 10000 0000', 'Concepteur développeur', 'Informatique', 'Alternant', 2,
        '35h/semaine, 3 jour télétravail',
        'Même si vous gagnez rien au moins vous travaillez des horaires correctes!!!', 'Savoir faire du HTML / CSS, JS front / back, React', 0, 'Mois', 'Euros');

INSERT INTO Offer (num, jobId, status, validDate, publishedDate, additionalInfo)
VALUES
    (1, 1, 'publiée', '2025-04-01 10:00:00', '2025-03-25 09:30:00', 'CV + LM de préférence + votre passeport et votre carnet de santé, aussi votre compte en banque'),
    (2, 1, 'publiée', '2025-04-10 14:15:00', '2025-03-30 13:45:00', 'CV + LM de préférence + votre passeport et votre carnet de santé, aussi votre compte en banque'),
    (3, 2, 'non publiée', '2025-04-20 16:00:00', NULL, 'Juste CV c’est suffisant'),
    (4, 3, 'publiée', '2025-04-03 11:00:00', '2025-03-28 08:00:00', 'Entretien direct!!!'),
    (5, 4, 'publiée', '2025-04-08 09:00:00', '2025-03-29 10:45:00', 'CV et LM'),
    (6, 5, 'expirée', '2024-12-01 12:00:00', '2024-11-15 10:00:00', 'Rien parce que je sais que je vais pas lire'),
    (7, 5, 'non publiée', '2025-04-15 15:30:00', NULL, 'Aller peut-être un CV juste pour la bonne figure'),
    (8, 6, 'publiée', '2025-04-06 17:00:00', '2025-03-31 14:00:00', 'Juste une LM, j’m’en fous de votre parcours scolaire'),
    (9, 7, 'expirée', '2025-01-10 13:00:00', '2024-12-20 09:15:00', 'Pas de document demandé pour cet entretien.'),
    (10, 1, 'expirée', '2025-01-12 13:00:00', '2024-12-22 10:00:00', 'Juste votre envie de travailler suffit ici.'),
    (11, 2, 'publiée', '2025-01-14 15:00:00', '2024-12-24 11:00:00', 'Pas besoin de diplôme, motivation exigée.'),
    (12, 3, 'publiée', '2025-01-16 14:30:00', '2024-12-26 13:30:00', 'On recherche avant tout des personnes enthousiastes.'),
    (13, 4, 'expirée', '2025-01-18 16:00:00', '2024-12-28 12:00:00', 'Venez comme vous êtes, pas de formalisme nécessaire.'),
    (14, 5, 'publiée', '2025-01-20 12:00:00', '2024-12-30 09:00:00', 'Envoyez juste un email de présentation.'),
    (15, 6, 'non publiée', '2025-01-22 10:30:00', '2025-01-01 08:00:00', 'Entretien rapide, pas de dossier requis.'),
    (16, 7, 'non publiée', '2025-01-24 11:15:00', '2025-01-03 09:45:00', 'Un sourire et de la bonne humeur suffisent.'),
    (17, 1, 'publiée', '2025-01-26 14:00:00', '2025-01-05 11:30:00', 'Préparez-vous à parler de vos expériences.'),
    (18, 2, 'expirée', '2025-01-28 13:30:00', '2025-01-07 12:15:00', 'Juste votre présence est requise.'),
    (19, 3, 'publiée', '2025-01-30 15:00:00', '2025-01-09 14:00:00', 'Aucune préparation écrite demandée.'),
    (20, 4, 'expirée', '2025-02-01 14:45:00', '2025-01-11 15:30:00', 'Simple entretien, aucune paperasse nécessaire.'),
    (21, 5, 'non publiée', '2025-02-03 16:00:00', '2025-01-13 16:00:00', 'Rencontre informelle autour d\'un café.'),
    (22, 6, 'publiée', '2025-02-05 17:00:00', '2025-01-15 17:15:00', 'Échange convivial sans formalité.'),
    (23, 7, 'publiée', '2025-02-07 15:30:00', '2025-01-17 18:30:00', 'Focus sur vos compétences humaines.'),
    (24, 1, 'non publiée', '2025-02-09 14:15:00', '2025-01-19 19:00:00', 'Pas de CV exigé, soyez juste sincère.'),
    (25, 2, 'non publiée', '2025-02-11 13:00:00', '2025-01-21 20:00:00', 'Envie de bosser ? C\'est le seul prérequis.'),
    (26, 3, 'publiée', '2025-02-13 15:30:00', '2025-01-23 21:00:00', 'Dossier minimaliste accepté.'),
    (27, 4, 'publiée', '2025-02-15 16:45:00', '2025-01-25 22:00:00', 'Nous valorisons l\'authenticité.'),
    (28, 5, 'expirée', '2025-02-17 14:30:00', '2025-01-27 23:00:00', 'Soyez vous-même, c\'est le meilleur CV.'),
    (29, 6, 'publiée', '2025-02-19 13:15:00', '2025-01-29 07:00:00', 'Entretien humain, pas de sélection sur papier.'),
    (30, 7, 'non publiée', '2025-02-21 15:00:00', '2025-01-31 08:00:00', 'Montrez-nous votre passion.'),
    (31, 1, 'expirée', '2025-02-23 14:00:00', '2025-02-02 09:00:00', 'Pas de formulaire, juste votre personnalité.');



INSERT INTO OrganizationRequest
VALUES (1, 3, '4455sd5f5sdf', 'Soltan corp v2', '2 rue de lindicatrice', 'Association', 'En attente');

INSERT INTO OrganizationRequest
VALUES (2, 3, 'bahAlorsCaStats', 'Soltan corp v56', 'R*+ rue de Pareto', 'Association', 'En attente');

INSERT INTO RequiredDocument (jobId, documentName)
VALUES
    (1, 'CV'),
    (1, 'Lettre de motivation'),
    (2, 'CV'),
    (2, 'Pièce d''identité'),
    (3, 'Lettre de motivation'),
    (4, 'CV'),
    (4, 'Lettre de motivation'),
    (4, 'Pièce d''identité'),
    (5, 'CV'),
    (6, 'Lettre de motivation'),
    (7, 'CV'),
    (7, 'Lettre de motivation');

INSERT INTO JoinOrganizationRequest VALUES
    (1, 6, '000 1100 10000 0000', 'En attente'),
    (2, 4, '000 0000 10000 0000', 'En attente');