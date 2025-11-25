import { Container } from "react-bootstrap";

interface Country {
    cca2: string;
    region: string;
    capital: string[];
    name: {
        common: string;
        nativeName: {
        // key karena nativeName banyak 
        [key: string]: { official: string };
        };
    };
    translations: {
        ind: {
            official: string;
        }
    }
    flags: { png: string; alt: string };
    subregion: string;
    population: number;
    cc2: string;
    cc3: string;
    maps: {
        googleMaps: string;
    };
    area: number;
    tld: string[];
}

async function getCountry(cc2: string): Promise<Country | null> {
    const url = `https://restcountries.com/v3.1/alpha/${cc2}`;

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        return data[0]; 
    } catch (err) {
        console.error(err);
        return null;
    }
}

const CountryInformationPage = async ({ params }: { params: { id: string } }) => {
    const { id } = await params;

    const country = await getCountry(id);

    if (!country) {
        return (
        <Container className="container-lg p-3 my-4" style={{ maxWidth: "75%" }}>
            <h2 className="text-center">Negara tidak ditemukan</h2>
        </Container>
        );
    }

    return (
        <Container className="container-lg p-3 my-4" style={{ maxWidth: "75%" }}>
            <h1 className="text-center pb-4" style={{fontSize: '1.5rem'}}><strong>Info Lengkap Negara</strong></h1>

            <div className="text-center mb-4">
                <img
                src={country.flags.png}
                alt={country.name.common}
                width={256}
                style={{ border: "1px solid #ddd" }}
                />
            </div>
            <div className="text-center text-justify mb-3">{country.flags.alt}</div>
            <div className="text-center">
                <h2 className="pb-2" style={{fontSize: '1.25rem'}}>{country.name.common}</h2>
                <p>Nama Resmi: {country.translations.ind.official}</p>
                <p>Ibukota: {country.capital?.[0]}</p>
                <p>Region: {country.region}</p>
                <p>Subregion: {country.subregion}</p>
                <p>Populasi: {country.population.toLocaleString()}</p>
                <p>Luas Wilayah: {country.area.toLocaleString()} km²</p>
                <p>Top-level Domain: {country.tld?.join(", ")}</p>

                <div>
                    <a
                        href={country.maps.googleMaps}
                        target="_blank"
                        className="btn btn-success mt-3"
                        style={{marginRight: '2rem'}}
                    >
                        Lihat di Google Maps
                    </a>
                    <a
                        href='/explore'
                        className="btn btn-primary mt-3"
                    >
                        Kembali ke Halaman Sebelumnya
                    </a>
                </div> 
            </div>
        </Container>
    );
};

export default CountryInformationPage;
