import React from 'react'
 import { teamMembers } from './teamMembers.js'


// Example team members array
// const teamMembers = [
//   {
//     image: '/images/dhanushka.jpg',
//     name: 'Dhanushka Sandaruwan',
//     role: 'මල් සරා',
//     description: 'Passionate about building beautiful interfaces.'
//   },
//   {
//     image: '/images/vihanga.jpg',
//     name: 'John Smith',
//     role: 'Backend Developer',
//     description: 'Loves working with APIs and databases.'
//   },
//   {
//     image: '/images/thimira.jpg',
//     name: 'John Smith',
//     role: 'Backend Developer',
//     description: 'Loves working with APIs and databases.'
//   },
//   {
//     image: '/images/piyumal.jpg',
//     name: 'Piyumal Sandaruwan',
//     role: 'Backend Developer',
//     description: 'Loves working with APIs and databases.'
//   },
//   {
//     image: '/images/umega.jpg',
//     name: 'Umega Eshan',
//     role: 'Backend Developer',
//     description: 'Loves working with APIs and databases.'
//   }
//   // Add more members as needed
// ]

function Team() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center shadow-lg rounded-lg  p-6 ">
              {member.image.startsWith('/images/')
                ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="mx-auto mb-4 w-24 h-24 rounded-full object-cover"
                  />
                )
                : (
                  <div className="text-5xl mb-4">{member.image}</div>
                )
              }
              <h3 className="font-semibold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-green-600 font-medium mb-3">{member.role}</p>
              <p className="text-sm text-gray-600">{member.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Team