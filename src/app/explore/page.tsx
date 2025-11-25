"use client";
import { useEffect, useState } from "react";
import Pagination from "react-bootstrap/Pagination";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";
import Link from "next/link";

interface Country {
  cca2: string;
  region: string;
  capital: string[];
  name: {
    common: string;
    official: string;
    nativeName: {
      [key: string]: { official: string };
    };
  };
  flags: { png: string };
}

async function getCountries(): Promise<Country[]> {
  const fields = "name,capital,region,cca2,flags";
  const url = `https://restcountries.com/v3.1/all?fields=${fields}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
}

export default function ExploreContent() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 20;

  useEffect(() => {
    getCountries().then((data) => {
      const sorted = data.sort((a,b) => a.name.common.localeCompare(b.name.common))
      setCountries(sorted)
    });
  }, []);

  // pagination logic
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentItems = countries.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(countries.length / itemsPerPage);

  const getFirstNativeOfficial = (item: Country): string => {
    const nativeNames = Object.values(item.name.nativeName);
    return nativeNames[0]?.official || item.name.official;
  };

  return (
    
    <Container style={{maxWidth: '75%'}}>
      {countries.length === 0 && (
          <div className="col-12 text-center">
            <p>Tidak ada data negara yang dapat ditampilkan!</p>
          </div>
        )}
      <div className="container-fluid py-5" id="explore">
        <h1 className="text-center pb-4">Daftar Negara di Dunia</h1>
        <div className="row g-4">
          {currentItems.map((item) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={item.cca2}>
              <div className="card h-100 card-hover-shadow">
                <h6 className="fw-bold fs-6 p-3 text-center text-truncate">
                  {item.name.common}
                </h6>

                <img
                  src={item.flags.png}
                  className="card-img-top"
                  alt={`Flag of ${item.name.common}`}
                  style={{ height: "172px", objectFit: "cover" }}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-center fs-5 text-truncate">
                    <Link 
                      href={`/explore/${item.cca2}`}
                      style={{textDecoration: 'none', color: 'var(--bs-list-group-color'}}
                    >
                      {getFirstNativeOfficial(item)}
                    </Link>
                  </h5>

                  <ul className="list-group list-group-flush mt-2">
                    <li className="list-group-item small border-0">
                      Region: {item.region}
                    </li>
                    <li className="list-group-item small border-0">
                      Capital: {item.capital?.join(", ") || "N/A"}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
      </div>
      <div className="d-flex justify-content-center mt-4">
        <Pagination>
          <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
            <Pagination.Prev
              onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            />
            {[...Array(totalPages)].map((_, index) => {
              const pageNum = index + 1;
              return (
                <Pagination.Item
                  key={pageNum}
                  active={pageNum === currentPage}
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </Pagination.Item>
              );
            })}
            <Pagination.Next
              onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            />
            <Pagination.Last
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
            />
          </Pagination>
        </div>
      </div>
    </Container>
  );
}