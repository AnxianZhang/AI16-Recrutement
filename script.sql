DROP TABLE IF EXISTS Attachment;
DROP TABLE IF EXISTS JobApplication;
DROP TABLE IF EXISTS Offer;
DROP TABLE IF EXISTS JobDescription;
DROP TABLE IF EXISTS EmploymentStatus;
DROP TABLE IF EXISTS JobType;
DROP TABLE IF EXISTS Admin;
DROP TABLE IF EXISTS OrganizationRequest;
DROP TABLE IF EXISTS User;
DROP TABLE IF EXISTS Person;
DROP TABLE IF EXISTS Organization;
DROP TABLE IF EXISTS OrganizationType;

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
    password  VARCHAR(50) NOT NULL,
    createdAt TIMESTAMP   NOT NULL,
    status    ENUM ('active', 'inactive'),
    userType  ENUM ('candidate', 'recruiter', 'administrator') NOT NULL,
    siren     VARCHAR(30),

    CONSTRAINT PK_USER_ID FOREIGN KEY (idPerson) REFERENCES Person (idPerson),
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

    CONSTRAINT FK_ORGANIZATION_REQUEST_USER_ID FOREIGN KEY (idRecruiter) REFERENCES User (idPerson),
    CONSTRAINT FK_ORGANIZATION_REQUEST_ORGANIZATION_TYPE FOREIGN KEY (typeOrganization) REFERENCES OrganizationType (label)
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
    salaryRange      VARCHAR(50),

    CONSTRAINT FK_JOB_DESCRIPTION_SIREN FOREIGN KEY (siren) REFERENCES Organization (siren),
    CONSTRAINT FK_JOB_DESCRIPTION_TYPE FOREIGN KEY (jobType) REFERENCES JobType (label),
    CONSTRAINT FK_JOB_DESCRIPTION_STATUS FOREIGN KEY (employmentStatus) REFERENCES EmploymentStatus (label),
    CONSTRAINT FK_JOB_DESCRIPTION_ID_MANAGER FOREIGN KEY (idManager) REFERENCES Person (idPerson)
);

CREATE TABLE Offer
(
    num            INTEGER PRIMARY KEY AUTO_INCREMENT,
    jobId          INTEGER NOT NULL,
    status         ENUM ('not published', 'published', 'expired'),
    validDate      TIMESTAMP,
    additionalInfo TEXT,

    CONSTRAINT FK_OFFER FOREIGN KEY (jobId) REFERENCES JobDescription (id)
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

CREATE TABLE Attachment
(
    attachedFilePath VARCHAR(100),
    offerNum         INTEGER NOT NULL,
    idPerson         INTEGER NOT NULL,

    PRIMARY KEY (offerNum, idPerson),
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
       (4, 'Ahmad', 'El Hajj');

INSERT INTO User
VALUES (1, 'zhang@gmail.com', 'A|48dLpdq)@', NOW(), 'inactive', 'administrator', NULL),
       (2, 'tea@gmail.com', '546dFZk8skjf!', NOW(), 'active', 'administrator', NULL),
       (3, 'soltan@gmail.com', 'L0iNorma|SY02', NOW(), 'active', 'recruiter', '000 1100 10000 0000'),
       (4, 'elHajj@gmail.com', 'L0iNorma|SY02', NOW(), 'active', 'candidate', NULL);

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
        'Un bon travail si vous cherchez de l expérience', '1000€ / mois'),
       (2, '000 0000 10000 0000', 'Ingénieur informatique', 'Ingénierie', 'Cadre', 1, '75h/semaine, 0 jour télétravail',
        'Vous voulez beaucoup de money? Cest ICI quil faut venir!!!', '10€ / h'),
       (3, '000 0000 10000 0000', 'Consultant', 'Cyber sécurité', 'Stage', 1, '20h/semaine',
        'Des gens malhonnetes veulent faire couler notre entreprise CYBERSECU VENEZ!!!!', '1234€ / mois'),
       (4, '000 0110 00000 0000', 'Concepteur développeur', 'Informatique', 'Stage', 2,
        '45h/semaine, 3 jour télétravail', 'Un bon travail si vous cherchez de l expérience', '0€ / mois'),
       (5, '000 0110 00000 0000', 'Architecte', 'Ingénierie', 'Cadre', 2, '80h/semaine, 5 jour télétravail',
        'Un bon travail si vous cherchez de l expérience', '9999€ / mois'),
       (6, '000 0110 00000 0000', 'Data Analyste', 'Intelligence Artificielle', 'CDD', 2,
        '40h/semaine, 3 jour télétravail', 'Un bon travail si vous cherchez de l expérience', '4444€ / mois'),
       (7, '000 0110 00000 0000', 'Concepteur développeur', 'Informatique', 'Alternant', 2,
        '35h/semaine, 3 jour télétravail',
        'Même si vous gagnez rien au moins vous travaillez des horaires correctes!!!', '0€ / mois');

INSERT INTO Offer
VALUES (1, 1, 'published', NOW(),
        'CV + LM de préférence + votre passport et votre carnet de santé, aussi votre compte en banque'),
       (2, 1, 'published', NOW(),
        'CV + LM de préférence + votre passport et votre carnet de santé, aussi votre compte en banque'),
       (3, 2, 'not published', NOW(), 'Juste CV cest suffisant'),
       (4, 3, 'published', NOW(), 'Entretien direct!!!'),
       (5, 4, 'published', NOW(), 'CV et LM'),
       (6, 5, 'expired', NOW(), 'Rien parce que je sais que je vais pas lire'),
       (7, 5, 'not published', NOW(), 'Aller peut être un CV juste pour la bonne figure'),
       (8, 6, 'published', NOW(), 'Juste une LM jmen fous de votre parcours scolaire'),
       (9, 7, 'expired', NOW(), 'Je sais plus quoi dire');

INSERT INTO OrganizationRequest
VALUES (1, 3, '4455sd5f5sdf', 'Soltan corp v2', '2 rue de lindicatrice', 'Association');

INSERT INTO OrganizationRequest
VALUES (2, 3, 'bahAlorsCaStats', 'Soltan corp v56', 'R*+ rue de Pareto', 'Association');
