export const credlyProfile = 'https://www.credly.com/users/hari-harsha-ummidi.80197d3a/badges/credly'

function badge(title:string, date:string, id:string){
  return {title,date,url:'https://www.credly.com/badges/'+id}
}

export const aiFundamentals = badge('Artificial Intelligence Fundamentals','18 Dec 2025','508df871-b12d-409b-93ae-7dbdc267258c')
export const communication = badge('Customer Engagement · Communication and Personality Dynamics','18 Dec 2025','404dd829-b5a4-4b5a-928f-973bc2eb7837')
export const problemSolving = badge('Customer Engagement · Problem Solving and Process Controls','18 Dec 2025','e71e8018-84a8-46aa-9c88-42716fc7fd54')

export const issuers = [
  {
    name:'Google Cloud',
    badges:[
      badge('Derive Insights from BigQuery Data','17 May 2026','0e74098b-0ec3-4d12-ac14-68c23d6a5f93'),
      badge('Build a Data Warehouse with BigQuery','16 May 2026','38b75d10-2552-4beb-8fdc-d504e988d57d'),
      badge('Implement Cloud Security Fundamentals on Google Cloud','16 May 2026','884a346c-914d-4ea2-8784-734b004a2782'),
      badge('Implement DevOps Workflows in Google Cloud','16 May 2026','102b5682-2934-4845-a79d-b4328882e5f7'),
      badge('Manage Kubernetes in Google Cloud','16 May 2026','4852bc9c-4da7-4723-88cf-537eb66b723f'),
      badge('Use Machine Learning APIs on Google Cloud','15 May 2026','5a2ea541-a681-4cda-87c3-03d4405fa38c'),
      badge('Set Up a Google Cloud Network','14 May 2026','e9aa80d9-14a2-4ef1-967f-ededb2789c1a'),
      badge('Deploy Kubernetes Applications on Google Cloud','13 May 2026','bb5b0510-fbc2-4fc8-b20e-14826b33d354'),
      badge('Develop Your Google Cloud Network','13 May 2026','889b10e8-4b14-4dd7-821d-928e06b4702c'),
      badge('The Basics of Google Cloud Compute','13 May 2026','6de3f146-7953-4be8-99d4-8c59f809f88e'),
      badge('Build a Website on Google Cloud','12 May 2026','5842b823-4e1d-40db-8db7-807d71c5d4f7'),
      badge('Deploy and Manage Applications on Google App Engine','12 May 2026','1de37d58-f116-48b1-87ae-76ea49f6d0a1'),
      badge('Build a Data Mesh with Dataplex','10 May 2026','278bc9cb-361e-4bc3-b7b5-59c5c2eff3cb')
    ]
  },
  {
    name:'IBM SkillsBuild',
    badges:[
      badge('Enterprise Design Thinking Practitioner','7 Jul 2026','8a71b7b1-04bb-4624-b52a-ba1346bd02ff'),
      badge('Team Essentials for Designing AI Solutions','7 Jul 2026','865f897d-88db-4f9d-bf0e-77f30fa5fc7b'),
      aiFundamentals,communication,problemSolving
    ]
  },
  {
    name:'Cisco',
    badges:[badge('Introduction to Modern AI','18 Nov 2026','d528e8ed-6175-465f-aff3-25942115e959')]
  },
  {
    name:'Microsoft Elevate',
    badges:[badge('AI Skills Passport','7 Jul 2026','22ddc1cf-9621-4617-a22f-a059cddd3b3b')]
  }
]
