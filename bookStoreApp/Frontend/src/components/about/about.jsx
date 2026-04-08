import Navbar from "../Navbar";
import Footer from "../Footer";

function About() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50 transition-colors dark:bg-slate-900">
        <div className="mt-12 min-h-screen bg-gradient-to-r from-blue-50 via-white to-gray-50 px-6 py-20 transition-colors dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <h1 className="text-5xl font-extrabold text-slate-800 dark:text-slate-100">
                Welcome to <span className="text-pink-500">Book Store</span>
              </h1>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
                Your one-stop destination for everything books. A place where
                stories come alive.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
              <div className="relative">
                <img
                  src="https://img.freepik.com/free-vector/hand-drawn-flat-design-stack-books-illustration_23-2149341698.jpg"
                  alt="Bookshelf"
                  className="rounded-xl shadow-lg shadow-slate-300/60 dark:shadow-black/40"
                />
                <div className="absolute left-4 top-4 rounded-lg bg-pink-500 px-4 py-2 font-semibold text-white shadow-md">
                  Inspiring Minds
                </div>
              </div>

              <div>
                <h2 className="mb-4 text-3xl font-bold text-slate-800 dark:text-slate-100">
                  Who We Are
                </h2>
                <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                  At <strong>Book Store</strong>, we believe in the
                  transformative power of books. Our goal is to provide a
                  curated selection of literary treasures that inspire, educate,
                  and entertain. Whether you&apos;re a fan of timeless classics or
                  modern bestsellers, we have something for everyone.
                </p>
              </div>
            </div>

            <div className="mt-16 text-center">
              <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
                Our Mission
              </h2>
              <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">
                Our mission is simple yet profound: to foster a love for reading
                in every individual. We aim to create a space where stories come
                alive, where imagination thrives, and where people connect
                through the shared love of literature.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-200/70 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20">
                <h3 className="text-xl font-bold text-pink-500">Wide Variety</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Books across all genres and categories.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-200/70 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20">
                <h3 className="text-xl font-bold text-pink-500">
                  Expert Curators
                </h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Personalized recommendations for every reader.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-200/70 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20">
                <h3 className="text-xl font-bold text-pink-500">
                  Community Events
                </h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  Author signings, book clubs, and more.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-200/70 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20">
                <h3 className="text-xl font-bold text-pink-500">
                  Cozy Ambiance
                </h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  A relaxing space for all book lovers.
                </p>
              </div>
            </div>

            <div className="mt-16 text-center">
              <p className="text-slate-500 dark:text-slate-400">
                Thank you for choosing <strong>Book Store</strong>. We can&apos;t
                wait to help you find your next favorite read.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;
