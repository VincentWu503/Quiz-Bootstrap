'use client'
import {Container, Row, Col, Form, Button, Card} from 'react-bootstrap';
import { FormEvent, useState } from "react";

// id INTEGER PRIMARY KEY AUTOINCREMENT, 
//               country VARCHAR(64) NOT NULL,
//               notes VARCHAR(255) NOT NULL,
//               is_visited BOOLEAN NOT NULL

interface WishlistForm {
    country: string,
    notes: string,
}

const API_BASE_URL = 'http://localhost:3001'

async function addWishlist(data: WishlistForm) {
    let resData;
    try {
        const res = await fetch(`${API_BASE_URL}/api/wishlist/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                country: data.country,
                notes: data.notes,
                is_visited: 0
            })
        });

        resData = await res.json();

        if (!res.ok) {
            throw new Error(JSON.stringify(resData));
        }

        return true;
    } catch (err) {
        alert(err);
        return false;
    }
}

export default function WishlistPage() {
    const [country, setCountry] = useState<string | null>(null);
    const [notes, setNotes] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!country || !notes) {
            alert('Form negara dan catatan wajib diisi!');
            return;
        } 

        const success = await addWishlist({
            country: country,
            notes: notes
        });
        if (success) alert('Data berhasil ditambahkan.');
    };

    return (
        <Container style={{maxWidth: '75%'}}>
            <Row className='my-3 py-3'>
                <Col md={12} className='mb-3'>
                    <Card className='text-center p-4'>
                        <h2>Tambah Wishlist</h2>
                        <Form className='mt-3 p-4 text-start' onSubmit={handleSubmit}>
                            <Form.Group className='mb-3' controlId='formName'>
                                <Form.Label>Negara yang Ingin dikunjungi</Form.Label>
                                <Form.Control 
                                    type='text' 
                                    placeholder='Masukkan nama negara'
                                    defaultValue={ country ?? "" }
                                    onChange={(e) => setCountry(e.target.value)}
                                >
                                </Form.Control>
                            </Form.Group>
                            <Form.Group className='mb-3' controlId='formMessage'>
                                <Form.Label>Catatan Mengenai Destinasi Impian</Form.Label>
                                <Form.Control 
                                    as='textarea' 
                                    rows={7} 
                                    style={{maxHeight: '172px'}}
                                    placeholder='Masukkan catatan'
                                    defaultValue={ notes ?? "" }
                                    onChange={(e) => setNotes(e.target.value)}
                                >
                            </Form.Control>
                            </Form.Group>
                            <div className='text-center'>
                                <Button className='btn btn-primary' type='submit' >
                                    Tambahkan
                                </Button>
                            </div>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
} 