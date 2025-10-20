import React from 'react'
import { benefits } from './benefits.js'
import Advertisement from '../home/Advertisement.jsx'

function MissionSection() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">How GoviMart Works</h2>
      </section>
      <section className="mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* For Buyers */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">For Buyers</h3>
            <div className="space-y-6">
              {[
                { step: '1', title: 'Browse Products', desc: 'Explore fresh produce from local farmers' },
                { step: '2', title: 'Contact Sellers', desc: 'Communicate directly with farmers' },
                { step: '3', title: 'Place Orders', desc: 'Secure payment and order placement' },
                { step: '4', title: 'Receive Fresh Produce', desc: 'Get farm-fresh items delivered' }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: '#2E7D32' }}>
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* For Farmers */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">For Farmers</h3>
            <div className="space-y-6">
              {[
                { step: '1', title: 'Register', desc: 'Create your farmer profile' },
                { step: '2', title: 'List Products', desc: 'Add your fresh produce with photos' },
                { step: '3', title: 'Connect with Buyers', desc: 'Receive orders and communicate' },
                { step: '4', title: 'Earn Better Prices', desc: 'Get fair pricing for your produce' }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: '#2E7D32' }}>
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Advertisement />

      </section>
    </div>
  )
}

export default MissionSection