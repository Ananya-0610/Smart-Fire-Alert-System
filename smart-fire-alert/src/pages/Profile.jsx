function Profile() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <div className="flex flex-col items-center">

          <img
            src="https://ui-avatars.com/api/?name=Ananya+Sharma&background=dc2626&color=fff&size=150"
            alt="Profile"
            className="rounded-full mb-5"
          />

          <h1 className="text-3xl font-bold">
            Ananya Sharma
          </h1>

          <p className="text-gray-500">
            Occupant
          </p>

        </div>

        <div className="mt-8 space-y-4">

          <div>
            <strong>Email :</strong> ananya@example.com
          </div>

          <div>
            <strong>Phone :</strong> +91 9876543210
          </div>

          <div>
            <strong>Building :</strong> Head Office
          </div>

          <div>
            <strong>Department :</strong> IT
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;