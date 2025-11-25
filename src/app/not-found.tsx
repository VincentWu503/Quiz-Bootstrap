import Link from 'next/link';
import Container from 'react-bootstrap/Container';

export default function NotFound() {
    return (
        <Container className='d-flex align-items-center justify-content-center' style={{minHeight: 'calc(100vh - 68px)'}}>
            <div style={{ textAlign: 'center', padding: '54px' }}>
                <h1 className='mb-4'>404 - Page Not Found</h1>
                <p>Halaman yang Anda coba akses tidak ada!</p>
                <a
                    href='/'
                    className="btn btn-primary mt-3"
                >
                    Kembali ke Beranda
                </a>
            </div>
        </Container>
    );
}