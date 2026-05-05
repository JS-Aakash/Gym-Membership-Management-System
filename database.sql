CREATE TABLE Membership (
    Membership_ID NUMBER PRIMARY KEY,
    Plan_Name VARCHAR2(50) NOT NULL,
    Duration_Months NUMBER NOT NULL,
    Fee NUMBER NOT NULL
);

CREATE TABLE Member (
    Member_ID NUMBER PRIMARY KEY,
    First_Name VARCHAR2(50) NOT NULL,
    Last_Name VARCHAR2(50) NOT NULL,
    Email VARCHAR2(100) UNIQUE,
    Join_Date DATE DEFAULT SYSDATE,
    Membership_ID NUMBER,
    FOREIGN KEY (Membership_ID) REFERENCES Membership(Membership_ID)
);

CREATE TABLE Trainer (
    Trainer_ID NUMBER PRIMARY KEY,
    First_Name VARCHAR2(50) NOT NULL,
    Last_Name VARCHAR2(50) NOT NULL,
    Specialization VARCHAR2(100),
    Salary NUMBER
);

CREATE TABLE Trainer_Assignment (
    Assignment_ID NUMBER PRIMARY KEY,
    Member_ID NUMBER,
    Trainer_ID NUMBER,
    Assignment_Date DATE DEFAULT SYSDATE,
    FOREIGN KEY (Member_ID) REFERENCES Member(Member_ID),
    FOREIGN KEY (Trainer_ID) REFERENCES Trainer(Trainer_ID)
);

CREATE TABLE Payment (
    Payment_ID NUMBER PRIMARY KEY,
    Member_ID NUMBER,
    Amount NUMBER NOT NULL,
    Payment_Date DATE DEFAULT SYSDATE,
    Payment_Method VARCHAR2(50),
    FOREIGN KEY (Member_ID) REFERENCES Member(Member_ID)
);

INSERT INTO Membership (Membership_ID, Plan_Name, Duration_Months, Fee) VALUES (1, 'Basic Monthly', 1, 30);
INSERT INTO Membership (Membership_ID, Plan_Name, Duration_Months, Fee) VALUES (2, 'Premium Annual', 12, 300);
INSERT INTO Membership (Membership_ID, Plan_Name, Duration_Months, Fee) VALUES (3, 'Pro Quarterly', 3, 85);
INSERT INTO Membership (Membership_ID, Plan_Name, Duration_Months, Fee) VALUES (4, 'Student Discount', 1, 20);
INSERT INTO Membership (Membership_ID, Plan_Name, Duration_Months, Fee) VALUES (5, 'Family Package', 6, 150);

INSERT INTO Member (Member_ID, First_Name, Last_Name, Email, Join_Date, Membership_ID) VALUES (1, 'qwertyu', 'wcce', 'john.doe@email.com', TO_DATE('2023-01-15', 'YYYY-MM-DD'), 2);
INSERT INTO Member (Member_ID, First_Name, Last_Name, Email, Join_Date, Membership_ID) VALUES (2, 'Jane', 'Smith', 'jane.smith@email.com', TO_DATE('2023-02-10', 'YYYY-MM-DD'), 1);
INSERT INTO Member (Member_ID, First_Name, Last_Name, Email, Join_Date, Membership_ID) VALUES (3, 'Mike', 'Johnson', 'mike.j@email.com', TO_DATE('2023-03-05', 'YYYY-MM-DD'), 3);
INSERT INTO Member (Member_ID, First_Name, Last_Name, Email, Join_Date, Membership_ID) VALUES (4, 'Emily', 'Davis', 'emily.d@email.com', TO_DATE('2023-04-20', 'YYYY-MM-DD'), 4);
INSERT INTO Member (Member_ID, First_Name, Last_Name, Email, Join_Date, Membership_ID) VALUES (5, 'Robert', 'Brown', 'robert.b@email.com', TO_DATE('2023-05-12', 'YYYY-MM-DD'), 5);

INSERT INTO Trainer (Trainer_ID, First_Name, Last_Name, Specialization, Salary) VALUES (1, 'Alex', 'Ferguson', 'Cardio', 3000);
INSERT INTO Trainer (Trainer_ID, First_Name, Last_Name, Specialization, Salary) VALUES (2, 'Sarah', 'Connor', 'Weightlifting', 3500);
INSERT INTO Trainer (Trainer_ID, First_Name, Last_Name, Specialization, Salary) VALUES (3, 'Bruce', 'Lee', 'Martial Arts', 4000);
INSERT INTO Trainer (Trainer_ID, First_Name, Last_Name, Specialization, Salary) VALUES (4, 'Diana', 'Prince', 'Yoga', 3200);
INSERT INTO Trainer (Trainer_ID, First_Name, Last_Name, Specialization, Salary) VALUES (5, 'Clark', 'Kent', 'Crossfit', 3800);

INSERT INTO Trainer_Assignment (Assignment_ID, Member_ID, Trainer_ID, Assignment_Date) VALUES (1, 1, 2, TO_DATE('2023-01-20', 'YYYY-MM-DD'));
INSERT INTO Trainer_Assignment (Assignment_ID, Member_ID, Trainer_ID, Assignment_Date) VALUES (2, 2, 4, TO_DATE('2023-02-15', 'YYYY-MM-DD'));
INSERT INTO Trainer_Assignment (Assignment_ID, Member_ID, Trainer_ID, Assignment_Date) VALUES (3, 3, 1, TO_DATE('2023-03-10', 'YYYY-MM-DD'));
INSERT INTO Trainer_Assignment (Assignment_ID, Member_ID, Trainer_ID, Assignment_Date) VALUES (4, 4, 3, TO_DATE('2023-04-25', 'YYYY-MM-DD'));
INSERT INTO Trainer_Assignment (Assignment_ID, Member_ID, Trainer_ID, Assignment_Date) VALUES (5, 5, 5, TO_DATE('2023-05-15', 'YYYY-MM-DD'));

INSERT INTO Payment (Payment_ID, Member_ID, Amount, Payment_Date, Payment_Method) VALUES (1, 1, 300, TO_DATE('2023-01-15', 'YYYY-MM-DD'), 'Credit Card');
INSERT INTO Payment (Payment_ID, Member_ID, Amount, Payment_Date, Payment_Method) VALUES (2, 2, 30, TO_DATE('2023-02-10', 'YYYY-MM-DD'), 'Cash');
INSERT INTO Payment (Payment_ID, Member_ID, Amount, Payment_Date, Payment_Method) VALUES (3, 3, 85, TO_DATE('2023-03-05', 'YYYY-MM-DD'), 'Debit Card');
INSERT INTO Payment (Payment_ID, Member_ID, Amount, Payment_Date, Payment_Method) VALUES (4, 4, 20, TO_DATE('2023-04-20', 'YYYY-MM-DD'), 'Online Transfer');
INSERT INTO Payment (Payment_ID, Member_ID, Amount, Payment_Date, Payment_Method) VALUES (5, 5, 150, TO_DATE('2023-05-12', 'YYYY-MM-DD'), 'Credit Card');

COMMIT;
