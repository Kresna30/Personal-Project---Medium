export function HomeCtg() {
  return (
    <>
      <main className="min-w-0 w-full p-4 md:p-6">
        <section id="product-section">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4 pt-2">
            <h1 className="text-4xl font-light tracking-tight text-gray-900 md:text-5xl">
              All Categories
            </h1>
          </div>
          <div className="w-full overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-600">
                  <th scope="col" className="px-4 py-3">
                    No.
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Categories Name
                  </th>
                </tr>
              </thead>
              <tbody
                id="table-product"
                className="divide-y divide-gray-200 text-sm text-gray-700"
              >
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">1</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    Dev Tools
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">2</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    Comics
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">3</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    E-Commerce
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">4</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    Architecture
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">5</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    Competition
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">6</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    Career
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">7</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    Database Management
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">8</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    Progamming Languages
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">9</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    Software Testing
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3">10</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-gray-900">
                    Virtual Reality
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
