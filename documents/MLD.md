#### NB: le caractère '#' correspond a la PRIMARY KEY et est par defaut NOT NULL

**TypeOrganisation**(#intitule: string)  
**Organisation**(#siren: string, nom: string, siegeSocial: string, type: TypeOrganisation) *avec {type NOT NULL}*  

**TypeUtilisateur**(#intitule: string)  
**Person**(#id: unsigned int, nom: string, prenom string)  
**Utilisateur**(#id: unsigned int, email: string, motDePasse: string, statut: enum("actif", "inactif"), telephone: string, dateCreation: DateTime, type: TypeUtilisateur, siren: Organisation) *avec {email UNIQUE, motDePasse NOT NULL, statut NOT NULL, dateCreation NOT NULL, type NOT NULL}*  

**TypeMetier**(#intitule: string)  
**StatutPoste**(#intitule: string)  
**FichePoste**(#id: unsigned int, intitule: string, organisation: Organisation, statut: StatutPoste, responsableHierarchique: Personne, type: TypeMetier, rythmeTravail: string, fourchetteSalaire: string, description: Text) *avec {organisation NOT NULL, status NOT NULL, responsableHierarchique NOT NULL, TypeMetier NOT NULL}*  
**Offre**(#num: unsigned int, poste: FichePoste, etat: enum("non publiée", "publiée", "expirée"), dateValidite: DateTime, indication: Text) *avec {post NOT NULL}*  

**Candidature**(date: DateTime,  #numOffre: Offre, #idPersonne: Utilisateur)  
**PieceJointe**(#candidature: Candiature, #cheminPieceJointe: string)  