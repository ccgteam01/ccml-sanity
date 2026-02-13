import {createClient} from '@sanity/client'

const client = createClient({
  projectId: 'm2fbgni0',
  dataset: 'production',
  useCdn: false,
  token: 'skTyDphqptbLPs6rVlVd0y5DrcI9EeJDF07iwieIrgetUZ2CAok5nfk6CD5kAGcrE8R1evdDAJxGmpCnBuHwlFgEImYBiQldp7hdavOQ0XHnD2afDQVdZtLVZZOAvbwbDtTZ02yo67mpf4TJCxEyioSILUxIjMpoxM8ljltTS8xaZd4YLCuu',
  apiVersion: '2026-02-12',
})

const coWorkers = [
  {name: "Manajit Das", type: "graduate", bsc: "B.Sc. A.B.N. Seal College, North Bengal University", msc: "M.Sc. IIT Hyderabad", research: "", email: "", order: 1},
  {name: "Priyanka Kanojia", type: "graduate", bsc: "B.Sc. Mumbai University", msc: "M.Sc. Mumbai University", research: "", email: "", order: 2},
  {name: "Shilpa", type: "graduate", bsc: "B.Sc. Kannur University", msc: "M.Sc. Cochin University of Science and Technology", research: "Mechanistic studies on asymmetric catalysis using computational and machine learning tools", email: "", order: 3},
  {name: "Gargee Kashyap", type: "graduate", bsc: "B.Sc. Gauhati University", msc: "M.Sc. Banaras Hindu University", research: "Exploration of catalytic reactions machine learning and computational approaches", email: "", order: 4},
  {name: "Nupur Jain", type: "graduate", bsc: "B.Sc. Punjab Chandigarh University", msc: "M.Sc. Punjab Chandigarh University", research: "Computational studies on catalytic reactions and use of machine learning in reaction discovery", email: "", order: 5},
  {name: "Ankit Ghosh", type: "graduate", bsc: "B.Sc. Ramakrishna Mission Vidyamandira, Belur", msc: "M.Sc. Indian Institute of Technology Bombay", research: "Exploring molecular world with artificial intelligence and computational chemistry tools", email: "", order: 6},
  {name: "Hariharan Swaminathan", type: "graduate", bsc: "B.Sc. Fergusson College, Pune.", msc: "M.Sc. University of Pune.", research: "Machine learning in organic chemistry", email: "", order: 7},
  {name: "Swastik", type: "graduate", bsc: "B.Sc. Hindu College, University of Delhi", msc: "M.Sc. Indian Institute of Technology Bombay", research: "Computational studies on mechanism of C-H activation reactions", email: "", order: 8},
  {name: "Prashant Singh", type: "graduate", bsc: "B.Sc. Deshbandhu College , University of Delhi", msc: "M.Sc. Sri Venkateswara College , University of Delhi", research: "Mechanistic studies on asymmetric catalysis using machine learning tools", email: "", order: 9},
  {name: "Upasana Deka", type: "graduate", bsc: "B.Sc. Gauhati University", msc: "M.Sc. Indian Institute of Technology, Dhanbad", research: "Exploration of asymmetric cataltic reactions using machine leaning tools", email: "", order: 10},
  {name: "Amritesh Pandey", type: "undergraduate", degree: "BS Chemistry - Indian Institute of Technology Bombay", research: "", email: "", order: 11},
  {name: "Muskaan Jain", type: "undergraduate", degree: "B.Tec. Computer Science and Engineering - Indian Institute of Technology Bombay", research: "", email: "", order: 12},
  {name: "Ujwal Shankar", type: "undergraduate", degree: "B.Tec. Computer Science and Engineering - Indian Institute of Technology Bombay", research: "", email: "", order: 13},
  {name: "Chirodeep", type: "undergraduate", degree: "M.Sc. Chemistry, Institute of Technology Bombay", research: "", email: "", order: 14}
];

const alumni = [
  {no: 1, name: "Dr. Mahendra P. Patil", position: "Faculty member, DAE, Mumbai", award: "Ely Lilly Asia Outstanding Thesis Award, 2009"},
  {no: 2, name: "Dr. Deepa Janardanan", position: "Faculty member, Central University, Kasargod, Kerala", award: "Ely Lilly Asia Outstanding Thesis Award, 2010"},
  {no: 3, name: "Dr. Dipankar Roy", position: "City University of New York", award: ""},
  {no: 4, name: "Dr. C. B. Shinisha", position: "", award: "Ely Lilly Asia Outstanding Thesis Award, 2011"},
  {no: 5, name: "Dr. R. Rajeev", position: "Assistant Professor, National Institute of Technology Rourkela, Odhisa", award: "Ely Lilly Asia Outstanding Thesis Award, 2012"},
  {no: 6, name: "Dr. Manju Kumari", position: "...", award: ""},
  {no: 7, name: "Dr. Hemanta K. Kisan", position: "Faculty Member, Utkal University Bhubaneswar, Odissa.", award: "Excellence in Thesis Award, IIT Bombay, 2017"},
  {no: 8, name: "Dr. Chandan Patel", position: "Ph.D. (University of Lyon, France)", award: ""},
  {no: 9, name: "Dr. Avishek Saha", position: "Ph.D. (Rice University, Houston, USA)", award: ""},
  {no: 10, name: "Dr. Gaurav Bharadwaj", position: "Ph.D. (University of Arizona, USA)", award: ""},
  {no: 11, name: "Dr. Rabindra Nath Manna", position: "Ph.D. (Technical University of Lodz, Poland)", award: ""},
  {no: 12, name: "Mr. Subodh C. Tiwari", position: "pursuing Ph.D. at University of Southern California, USA", award: ""},
  {no: 13, name: "Dr. Kaushik Nanda", position: "Ph.D. (University of California, Riverside, USA", award: "IIT Bombay Silver Medal"},
  {no: 14, name: "Dr. Pragya Verma", position: "Ph.D. University of Minnesotta, USA", award: ""},
  {no: 15, name: "Ms. Oindrilla Bhattacharya", position: "", award: ""},
  {no: 16, name: "Mr. Gadadhar Barman", position: "", award: ""},
  {no: 17, name: "Mr. Anandgopal Sarkar", position: "", award: ""},
  {no: 18, name: "Dr. Vivek Kumar", position: "Faculty Member, State University of New York, USA", award: ""},
  {no: 19, name: "Ms. Saloni Sahni", position: "MBA, Harvard Business School, Massachusetts, USA", award: ""},
  {no: 20, name: "Mr. Sudarshan Wadkar", position: "Pursuing Ph.D.(Software Engineering), Carnegie Mellon University, Pittsburgh, USA", award: ""},
  {no: 21, name: "Dr. Megha Anand", position: "Ph.D. (University of Georgia, Athens, USA)", award: ""},
  {no: 22, name: "Dr. Arkajyoti Sengupta", position: "Ph.D. Indiana University Bloomington, USA", award: ""},
  {no: 23, name: "Mr. Ramesh Katkam", position: "", award: ""},
  {no: 24, name: "Mr. Abhishek Parija", position: "Pursuing Ph.D., Texas A&M University, USA", award: ""},
  {no: 25, name: "Dr. Rositha Kuniyil", position: "Ph. D., IICIQ - Institut Català'Investigacióíca, Tarragona, Spain.", award: ""},
  {no: 26, name: "Dr. Pritha Verma", position: "Ph.D., The Scripps Research Institute, La Jola, California, USA", award: "IIT Bombay Silver Medal"},
  {no: 27, name: "Mr. Loka Naik, P.", position: "", award: ""},
  {no: 28, name: "Dr. Akanksha Thawani", position: "Ph.D., Princeton University, New Jersey, USA", award: "IIT Bombay Silver Medal"},
  {no: 29, name: "Dr. Garima Jindal", position: "Assistant Professor, Department of Organic Chemistry, Indian Institute of Science Bangalore.", award: "Ely Lilly Asia Outstanding Thesis Award, 2015"},
  {no: 30, name: "Dr. Akhilesh K. Sharma", position: "Postdoctoral researcher, Kyoto University, Japan", award: "Ely Lilly Asia Outstanding Thesis Award, 2014"},
  {no: 31, name: "Dr. Srimukh Prasad", position: "Ph.D. University of California Berkeley", award: "IIT Bombay Silver Medal"},
  {no: 32, name: "Ms. Khushboo Gupta", position: "Research staff, Dabur health care", award: ""},
  {no: 33, name: "Mr. Prafull Prakash", position: "...", award: ""},
  {no: 34, name: "Dr. Santanu Malakar", position: "Postdoctoral Researcher at University of Pennsylvania, USA.", award: ""},
  {no: 35, name: "Mr. Sandip Das", position: "Scientist, BARC, Trombay, Mumbai", award: ""},
  {no: 36, name: "Dr. Vibin Abraham", position: "Postdoctoral Researcher at University of Michigan, Ann Arbor, USA.", award: ""},
  {no: 37, name: "Mr. Sohang Kundu", position: "Pursuing Ph.D. at University of Illionis Urbana Champign (UIUC). USA.", award: ""},
  {no: 38, name: "Ms. Heena Ugale", position: "Pharma Company, USA.", award: ""},
  {no: 39, name: "Mr. Sayan Banerjee", position: "Pursuing Ph.D. at University of Pennsylvania, Philadelphia, USA.", award: ""},
  {no: 40, name: "Ms. S. V. Shree Sowdarya", position: "Pursuing Ph.D. at Colarado State University, Fort Collins, USA.", award: ""},
  {no: 41, name: "Mr. Yogesh Todarwal", position: "Pursuing Ph.D. at Royal Institute of Technology (KTH), Stockholm, Sweden.", award: ""},
  {no: 42, name: "Dr. Yernaidu Reddi", position: "Pharma R&D, Bangalore, India.", award: "Excellence in Thesis Award, IIT Bombay, 2018"},
  {no: 43, name: "Dr. Bangaru Bhaskararao", position: "Postdoctoral Researcher at University of Pennsylvania, PA, USA.", award: ""},
  {no: 44, name: "Dr. A. Sreenithya", position: "Postdoctoral Researcher at Colorado State University, Fort Collins, USA.", award: ""},
  {no: 45, name: "Dr. Dilna Sreedhar", position: "---", award: ""},
  {no: 46, name: "Mr. Sahil Popli", position: "Pursuing Ph.D. at The Rutgers University, New Jersey, USA", award: ""},
  {no: 47, name: "Mr. Ravi Kumar", position: "---", award: ""},
  {no: 48, name: "Dr. Yuvraj Dangat", position: "Pharma R&D Organization, Bangalore", award: ""},
  {no: 49, name: "Dr. Avtar Changotra", position: "Assistant Professor, University of Jammu, India", award: "Excellence in Thesis Award, IIT Bombay, 2019"},
  {no: 50, name: "Dr. Athira C", position: "Postdoctoral Researcher, KAUST, Saudi Arabia", award: ""},
  {no: 51, name: "Dr. Monika Pareek", position: "Postdoctoral Researcher at Uppsala University, Sweden", award: "Excellence in Thesis Award, IIT Bombay, 2020"},
  {no: 52, name: "Dr. Anju Unnikrishnan", position: "----", award: ""},
  {no: 53, name: "Mr. Achyut Gogoi", position: "Purusing Ph.D. at Texas A&M, USA", award: ""},
  {no: 54, name: "Dr. Soumi Tribedi", position: "Postdoctoral Researcher at University of Michigan, Ann Arbor, USA", award: ""},
  {no: 55, name: "Dr. Sukriti Singh", position: "Postdoctoral Researcher at University of Cambridge, UK", award: "Excellence in Thesis Award, IIT Bombay, 2023"},
  {no: 56, name: "Ms. Nikita Grover", position: "----", award: ""},
  {no: 57, name: "Mr. Ravi Mourya", position: "Pusuring Ph.D. at Penn. State. USA", award: ""},
  {no: 58, name: "Dr. Surya, K.", position: "Research Associate, IIT Palakkad", award: ""},
  {no: 59, name: "Mr. Mihir Surve", position: "Pusuring Ph.D. at University of Notre Dame, Indiana. USA", award: ""},
  {no: 60, name: "Dr. Nikhil Borse", position: "Postdoctoral Researcher at University of Gottingen, Germany", award: "Excellence in Thesis Award, IIT Bombay, 2025"},
  {no: 61, name: "Dr. Supratim Ghosh", position: "Postdoctoral Researcher at The University of British Columbia, Canada", award: "Excellence in Thesis Award, IIT Bombay, 2025"},
  {no: 62, name: "Dr. Ajnabiul Hoque", position: "Postdoctoral Researcher at University of Munster, Germany", award: ""},
  {no: 63, name: "Mr. Amrut Mondal", position: "", award: ""}
];

const awards = [
  {text: "National Award to Teachers (Higher Education), 2023.", order: 1},
  {text: "Associate Editor, The Journal of Organic Chemistry, a leading journal published by the American Chemical Society (2023-till date).", order: 2},
  {text: "Member of the Editorial Advisory Board of Journal of Computational Chemistry, published by Wiley (2025-till date).", order: 3},
  {text: "Member of the Editorial Advisory Board of 'Chem', a flagship journal published by Cell press (2023-till date).", order: 4},
  {text: "Fellow of the National Academy of Sciences, India. 2021.", order: 5},
  {text: "Member of the Editorial Board of 'Chemical Soceity Reviews', a flagship journal published by the Royal Society of Chemistry (2021-till date).", order: 6},
  {text: "Prof. S.C. Bhattacharya Award for Excellence in Pure Sciences, IIT Bombay (2020).", order: 7},
  {text: "Member of IUPAC Subcommittee on Structural and Mechanistic Chemistry, (2020-)", order: 8},
  {text: "Shanti Swarup Bhatnagar Prize in Chemical Sciences 2019.", order: 9},
  {text: "Elected Member of Board of the Asia Pacific Association of Theoretical and Computational Chemists (APATCC), (2019-)", order: 10},
  {text: "Member of the Editorial Advisory Board of 'Chemical Science', a flagship journal of the Royal Society of Chemistry (June 2019-2021).", order: 11},
  {text: "Editorial Board, 'WIREs Computational Molecular Science', a leading journal, published by Wiley (2018-2023).", order: 12},
  {text: "Member of the Editorial Advisory Board of 'ACS Catalysis', a leading journal, published by the American Chemical Society (2018-2022).", order: 13},
  {text: "IIT Bombay Research Award, 2017.", order: 14},
  {text: "Prof. S. P. Sukhatme Excellence in Teaching Award, IIT Bombay, 2017.", order: 15},
  {text: "Organizing Chair, 8th Asia Pacific Conference of Theoretical and Computational Chemistry, IIT Bombay, 2017.", order: 16},
  {text: "Institute Chair Professor, June 2017- June 2020.; Class of 1998 Chair in Quantum Computing (July 2020-June 2023); Google Cloud Chair Professor (June 2024-June 2027).", order: 17},
  {text: "The 30th Annual Charles A. Coulson Lecture, The Center for Computational Quantum Chemistry and Department of Chemistry, University of Georgia, Athens, GA, USA (February, 2017).", order: 18},
  {text: "Member of the Editorial Advisory Board of 'Organic Letters', a leading journal published by the American Chemical Society (Since 2017).", order: 19},
  {text: "Fellow of the Indian Academy of Sciences, Bangalore, 2017.", order: 20},
  {text: "A.V. Ramarao Research Foundation Prize Lecture, Javaharlal Nehru Center for Advanced Scientific Research (JNCASR), Bangalore, 2017.", order: 21},
  {text: "Fellow of the Royal Society of Chemistry (leaders in the field), 2015.", order: 22},
  {text: "Member of the Editorial Advisory Board, Resonance - Journal of Science Education, Published jointly by the Indian Academy of Sciences and Springer, 2013-2018.", order: 23},
  {text: "Elected to the board of World Association of Theoretical and Computational Chemists (WATOC), 2014.", order: 24},
  {text: "Chemical Research Society of India Bronze Medal (2014) in Recognition of the Contributions to Research in Chemistry.", order: 25},
  {text: "A.V. Ramarao Research Foundation Young Scientist Award 2011.", order: 26},
  {text: "Industrial Research and Consultancy (IRCC-IIT Bombay) Best Research Paper Award 2011", order: 27},
  {text: "IIT Bombay 'Excellence in Teaching' Award 2009.", order: 28},
  {text: "National Academy of Sciences India Young Scientist Platinum Jubilee Award 2008.", order: 29},
  {text: "IIT Bombay Young Investigator Award 2006.", order: 30},
  {text: "Associateship of the Indian Academy of Sciences (IAS) Bangalore, 2006.", order: 31},
  {text: "Indian National Science Academy (INSA) Medal for Young Scientist, 2006.", order: 32},
  {text: "Chemical Research Society of India (CRSI) Young Scientist Award 2006", order: 33},
  {text: "Best PhD thesis award, 2001, Department of Organic Chemistry, Indian Institute of Science, Bangalore.", order: 34},
  {text: "Gold Medallist in M. Sc. (Chemistry), 1996, University of Kerala.", order: 35},
  {text: "K. R. Krishna Iyer Memorial Gold medal for outstanding academic achievements for the year 1996, University of Kerala.", order: 36}
];

async function migrate() {
  console.log('Starting migration...');
  
  // // Migrate coworkers
  // console.log('\nMigrating coworkers...');
  // for (const person of coWorkers) {
  //   try {
  //     await client.create({_type: 'coworker', ...person});
  //     console.log(`✓ Created coworker: ${person.name}`);
  //   } catch (error) {
  //     console.error(`✗ Error creating ${person.name}:`, error);
  //   }
  // }
  
  // // Migrate alumni
  // console.log('\nMigrating alumni...');
  // for (const person of alumni) {
  //   try {
  //     await client.create({_type: 'alumni', ...person});
  //     console.log(`✓ Created alumni: ${person.name}`);
  //   } catch (error) {
  //     console.error(`✗ Error creating ${person.name}:`, error);
  //   }
  // }
  
  // Migrate awards
  console.log('\nMigrating awards...');
  
  // Delete existing awards
  console.log('Deleting existing awards...');
  try {
    const existingAwards = await client.fetch('*[_type == "award"]');
    for (const award of existingAwards) {
      await client.delete(award._id);
      console.log(`✓ Deleted existing award: ${award._id}`);
    }
  } catch (error) {
    console.error('✗ Error deleting existing awards:', error);
  }
  
  // Create new awards
  for (const award of awards) {
    try {
      await client.create({_type: 'award', ...award});
      console.log(`✓ Created award`);
    } catch (error) {
      console.error(`✗ Error creating award:`, error);
    }
  }
  
  console.log('\n✅ Migration complete!');
}

migrate();
