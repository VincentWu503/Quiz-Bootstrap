'use client';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <Container style={{maxWidth: '75%'}}>
      <Row className="align-items-center">
        <Col xs={12} md={6} xl={7} className="mb-lg-0 py-5 py-md-6">
          <div className="mb-3 mb-md-5 lh-1">
            <h1 className="rfs-30 text-primary">Destinasi Tempat Impian Saya.</h1>
          </div>
          <div>
            <Button variant="dark" size="lg" onClick={() => router.push('/explore')}>
              Eksplor Negara
            </Button>
          </div>
        </Col>

        <Col xs={12} md={6} xl={5}>
          <div className="md-4  lh-lg" style={{textAlign: 'justify'}}>
            <p className="rfs-7">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam hic laudantium, fugiat totam, accusamus in optio eaque dolor harum quo illo iure reiciendis! Ut dolorem odio excepturi recusandae, numquam ipsum?
            </p>
          </div>
        </Col>
      </Row>
      <Row>
        <Col md={12} className="g-0" >
          <div>
            <Image 
              src="https://images.unsplash.com/photo-1489058535093-8f530d789c3b?crop=entropy&amp;cs=tinysrgb&amp;fit=crop&amp;fm=jpg&amp;ixid=MnwzNzg0fDB8MXxzZWFyY2h8Mzl8fGFyY2hpdGVjdHVyZXxlbnwwfDB8fHwxNjM0MzgwMDgz&amp;ixlib=rb-1.2.1&amp;q=80&amp;w=1620&amp;h=1152"
              alt="Photo by Sandro Katalina"
              fluid 
              style={{ 
                display: 'block', 
                objectFit: 'cover', 
                maxHeight: '40vh', 
                height: '100%', 
                width: '100%',
                margin: 'auto'
              }}
            />
          </div>
          <div className="py-3" style={{textAlign: 'center'}}>
            <p>535240039 - Vincent</p>
          </div>
        </Col>
      </Row>
    </Container>
  );
} 