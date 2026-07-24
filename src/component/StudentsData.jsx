import { dividerClasses } from '@mui/material'
import React from 'react'



/*
createa a dataset  of 50 students, with name,
age, city, country, id, gender, email and
display all information in the UI 
*/

const students = [
    { id: 1, name: 'Ava Johnson', age: 19, city: 'Lagos', country: 'Nigeria', gender: 'Female', email: 'ava.johnson1@example.com' },
    { id: 2, name: 'Liam Smith', age: 20, city: 'Abuja', country: 'Nigeria', gender: 'Male', email: 'liam.smith2@example.com' },
    { id: 3, name: 'Olivia Williams', age: 21, city: 'Accra', country: 'Ghana', gender: 'Female', email: 'olivia.williams3@example.com' },
    { id: 4, name: 'Noah Brown', age: 22, city: 'Nairobi', country: 'Kenya', gender: 'Male', email: 'noah.brown4@example.com' },
    { id: 5, name: 'Emma Jones', age: 18, city: 'Cape Town', country: 'South Africa', gender: 'Female', email: 'emma.jones5@example.com' },
    { id: 6, name: 'Oliver Garcia', age: 23, city: 'Cairo', country: 'Egypt', gender: 'Male', email: 'oliver.garcia6@example.com' },
    { id: 7, name: 'Sophia Miller', age: 19, city: 'London', country: 'United Kingdom', gender: 'Female', email: 'sophia.miller7@example.com' },
    { id: 8, name: 'Elijah Davis', age: 20, city: 'Manchester', country: 'United Kingdom', gender: 'Male', email: 'elijah.davis8@example.com' },
    { id: 9, name: 'Isabella Rodriguez', age: 21, city: 'New York', country: 'United States', gender: 'Female', email: 'isabella.rodriguez9@example.com' },
    { id: 10, name: 'James Martinez', age: 22, city: 'Los Angeles', country: 'United States', gender: 'Male', email: 'james.martinez10@example.com' },
    { id: 11, name: 'Mia Hernandez', age: 18, city: 'Toronto', country: 'Canada', gender: 'Female', email: 'mia.hernandez11@example.com' },
    { id: 12, name: 'Benjamin Lopez', age: 23, city: 'Vancouver', country: 'Canada', gender: 'Male', email: 'benjamin.lopez12@example.com' },
    { id: 13, name: 'Charlotte Gonzalez', age: 20, city: 'Sydney', country: 'Australia', gender: 'Female', email: 'charlotte.gonzalez13@example.com' },
    { id: 14, name: 'Lucas Wilson', age: 21, city: 'Melbourne', country: 'Australia', gender: 'Male', email: 'lucas.wilson14@example.com' },
    { id: 15, name: 'Amelia Anderson', age: 19, city: 'Mumbai', country: 'India', gender: 'Female', email: 'amelia.anderson15@example.com' },
    { id: 16, name: 'Mason Thomas', age: 22, city: 'Delhi', country: 'India', gender: 'Male', email: 'mason.thomas16@example.com' },
    { id: 17, name: 'Harper Taylor', age: 20, city: 'Tokyo', country: 'Japan', gender: 'Female', email: 'harper.taylor17@example.com' },
    { id: 18, name: 'Ethan Moore', age: 21, city: 'Osaka', country: 'Japan', gender: 'Male', email: 'ethan.moore18@example.com' },
    { id: 19, name: 'Evelyn Jackson', age: 18, city: 'Seoul', country: 'South Korea', gender: 'Female', email: 'evelyn.jackson19@example.com' },
    { id: 20, name: 'Alexander Martin', age: 23, city: 'Beijing', country: 'China', agender: 'Male', email: 'alexander.martin20@example.com' },
    { id: 21, name: 'Abigail Lee', age: 19, city: 'Shanghai', country: 'China', gender: 'Female', email: 'abigail.lee21@example.com' },
    { id: 22, name: 'Michael Perez', age: 20, city: 'Sao Paulo', country: 'Brazil', gender: 'Male', email: 'michael.perez22@example.com' },
    { id: 23, name: 'Emily Thompson', age: 21, city: 'Rio de Janeiro', country: 'Brazil', gender: 'Female', email: 'emily.thompson23@example.com' },
    { id: 24, name: 'Daniel White', age: 22, city: 'Buenos Aires', country: 'Argentina', gender: 'Male', email: 'daniel.white24@example.com' },
    { id: 25, name: 'Elizabeth Harris', age: 18, city: 'Mexico City', country: 'Mexico', gender: 'Female', email: 'elizabeth.harris25@example.com' },
    { id: 26, name: 'Matthew Sanchez', age: 23, city: 'Paris', country: 'France', gender: 'Male', email: 'matthew.sanchez26@example.com' },
    { id: 27, name: 'Sofia Clark', age: 19, city: 'Berlin', country: 'Germany', gender: 'Female', email: 'sofia.clark27@example.com' },
    { id: 28, name: 'Joseph Ramirez', age: 20, city: 'Madrid', country: 'Spain', gender: 'Male', email: 'joseph.ramirez28@example.com' },
    { id: 29, name: 'Chloe Lewis', age: 21, city: 'Rome', country: 'Italy', gender: 'Female', email: 'chloe.lewis29@example.com' },
    { id: 30, name: 'David Robinson', age: 22, city: 'Amsterdam', country: 'Netherlands', gender: 'Male', email: 'david.robinson30@example.com' },
    { id: 31, name: 'Avery Walker', age: 18, city: 'Dublin', country: 'Ireland', gender: 'Female', email: 'avery.walker31@example.com' },
    { id: 32, name: 'Samuel Young', age: 23, city: 'Stockholm', country: 'Sweden', gender: 'Male', email: 'samuel.young32@example.com' },
    { id: 33, name: 'Ella Allen', age: 19, city: 'Oslo', country: 'Norway', gender: 'Female', email: 'ella.allen33@example.com' },
    { id: 34, name: 'Christopher King', age: 20, city: 'Helsinki', country: 'Finland', gender: 'Male', email: 'christopher.king34@example.com' },
    { id: 35, name: 'Grace Wright', age: 21, city: 'Warsaw', country: 'Poland', gender: 'Female', email: 'grace.wright35@example.com' },
    { id: 36, name: 'Andrew Scott', age: 22, city: 'Prague', country: 'Czech Republic', gender: 'Male', email: 'andrew.scott36@example.com' },
    { id: 37, name: 'Victoria Green', age: 18, city: 'Vienna', country: 'Austria', gender: 'Female', email: 'victoria.green37@example.com' },
    { id: 38, name: 'Joshua Adams', age: 23, city: 'Zurich', country: 'Switzerland', gender: 'Male', email: 'joshua.adams38@example.com' },
    { id: 39, name: 'Lily Baker', age: 19, city: 'Brussels', country: 'Belgium', gender: 'Female', email: 'lily.baker39@example.com' },
    { id: 40, name: 'Ryan Nelson', age: 20, city: 'Lisbon', country: 'Portugal', gender: 'Male', email: 'ryan.nelson40@example.com' },
    { id: 41, name: 'Zoey Carter', age: 21, city: 'Athens', country: 'Greece', gender: 'Female', email: 'zoey.carter41@example.com' },
    { id: 42, name: 'Nathan Mitchell', age: 22, city: 'Istanbul', country: 'Turkey', gender: 'Male', email: 'nathan.mitchell42@example.com' },
    { id: 43, name: 'Hannah Perez', age: 18, city: 'Dubai', country: 'United Arab Emirates', gender: 'Female', email: 'hannah.perez43@example.com' },
    { id: 44, name: 'Christian Roberts', age: 23, city: 'Doha', country: 'Qatar', gender: 'Male', email: 'christian.roberts44@example.com' },
    { id: 45, name: 'Layla Turner', age: 19, city: 'Riyadh', country: 'Saudi Arabia', gender: 'Female', email: 'layla.turner45@example.com' },
    { id: 46, name: 'Isaac Phillips', age: 20, city: 'Tel Aviv', city: 'Israel', gender: 'Male', email: 'isaac.phillips46@example.com' },
    { id: 47, name: 'Nora Campbell', age: 21, city: 'Singapore', country: 'Singapore', gender: 'Female', email: 'nora.campbell47@example.com' },
    { id: 48, name: 'Jonathan Parker', age: 22, city: 'Kuala Lumpur', country: 'Malaysia', gender: 'Male', email: 'jonathan.parker48@example.com' },
    { id: 49, name: 'Scarlett Evans', age: 18, city: 'Jakarta', country: 'Indonesia', gender: 'Female', email: 'scarlett.evans49@example.com' },
    { id: 50, name: 'Dylan Edwards', age: 23, city: 'Manila', country: 'Philippines', gender: 'Male', email: 'dylan.edwards50@example.com' },
    { id: 51, name: 'Maya Collins', age: 19, city: 'Hanoi', country: 'Vietnam', gender: 'Female', emil: 'maya.collins51@example.com' },
    { id: 52, name: 'Caleb Stewart', age: 20, city: 'Bangkok', country: 'Thailand', gender: 'Male', email: 'caleb.stewart52@example.com' },
    { id: 53, name: 'Penelope Morris', age: 21, city: 'Auckland', country: 'New Zealand', gender: 'Female', email: 'penelope.morris53@example.com' },
    { id: 54, name: 'Henry Rogers', age: 22, city: 'Santiago', country: 'Chile', gender: 'Male', email: 'henry.rogers54@example.com' },
    { id: 55, name: 'Riley Reed', age: 18, city: 'Bogota', country: 'Colombia', gender: 'Female', email: 'riley.reed55@example.com' },
    { id: 56, name: 'Owen Cook', age: 23, city: 'Lima', country: 'Peru', gender: 'Male', email: 'owen.cook56@example.com' },
    { id: 57, name: 'Leah Morgan', age: 19, city: 'Casablanca', country: 'Morocco', gender: 'Female', email: 'leah.morgan57@example.com' },
    { id: 58, name: 'Jack Bell', age: 20, city: 'Algiers', country: 'Algeria', gender: 'Male', email: 'jack.bell58@example.com' },
    { id: 59, name: 'Ellie Murphy', age: 21, city: 'Tunis', country: 'Tunisia', gender: 'Female', email: 'ellie.murphy59@example.com' },
    { id: 60, name: 'Luke Bailey', age: 22, city: 'Dakar', country: 'Senegal', gender: 'Male', email: 'luke.bailey60@example.com' },
]


function StudentsData() {
    return (
        <div>
            {students}
            {/*console.log(students[2])*/}
        </div>
    )
}

export default StudentsData