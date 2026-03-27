import React from 'react'

const Home = () => {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-600">
          Dashboard
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Your budget tracker is loading correctly.
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-600">
          This page was blank before because the dashboard route rendered an empty
          component. You can now see that localhost is working and continue building
          your dashboard here.
        </p>
      </div>
    </main>
  )
}

export default Home
