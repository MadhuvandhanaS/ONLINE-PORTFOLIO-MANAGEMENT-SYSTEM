export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Portfolio Builder
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Create stunning resumes and portfolio websites with AI-powered tools
          </p>
          <div className="bg-white rounded-lg shadow-xl p-8 mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">
              Welcome to Your Portfolio Builder
            </h2>
            <p className="text-gray-600 mb-6">
              Build professional resumes, create beautiful portfolio websites, and showcase your work to the world.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="p-6 bg-blue-50 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-900 mb-2">Resume Builder</h3>
                <p className="text-blue-700">Create ATS-friendly resumes with multiple templates</p>
              </div>
              <div className="p-6 bg-purple-50 rounded-lg">
                <h3 className="text-xl font-semibold text-purple-900 mb-2">Portfolio Sites</h3>
                <p className="text-purple-700">Generate beautiful portfolio websites instantly</p>
              </div>
              <div className="p-6 bg-green-50 rounded-lg">
                <h3 className="text-xl font-semibold text-green-900 mb-2">AI-Powered</h3>
                <p className="text-green-700">Smart recommendations and optimization tools</p>
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            <p>✅ Application is running successfully</p>
            <p className="mt-2">Port: 3000</p>
          </div>
        </div>
      </div>
    </div>
  )
}
