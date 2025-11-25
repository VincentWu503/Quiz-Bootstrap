'use client'
import { Button, Container, Form, Modal } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck, faPencil, faTrash } from '@fortawesome/free-solid-svg-icons'
import { FormEvent, useEffect, useState } from "react";

// id INTEGER PRIMARY KEY AUTOINCREMENT, 
//               country VARCHAR(64) NOT NULL,
//               notes VARCHAR(255) NOT NULL,
//               is_visited BOOLEAN NOT NULL

interface Wishlist {
    id: number,
    country: string,
    notes: string,
    is_visited: number
}

const API_BASE_URL = 'http://localhost:3001'

async function getWishlists(): Promise<Wishlist[]> {
    try {
        const res = await fetch(`${API_BASE_URL}/api/wishlist`);
        if (!res.ok) throw new Error("Failed to fetch");
        return await res.json();
    } catch (err) {
        console.error(err);
        return [];
    }
}

async function updateWishlist(id: number, updatedData: Partial<Wishlist>) {
    const allowedKeys = ['country', 'notes', 'is_visited'];

    // Filter hanya field valid
    const filteredData: any = {};
    Object.keys(updatedData).forEach((key) => {
        if (allowedKeys.includes(key)) {
            filteredData[key] = (updatedData as any)[key];
        }
    });

    if (Object.keys(filteredData).length === 0) {
        alert('Minimal satu field valid harus dikirim!');
        return;
    }

    try {
        const res = await fetch(`${API_BASE_URL}/api/wishlist/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(filteredData)
        });
        if (!res.ok){
            throw new Error(`Failed to update wishlist! ${res.json}`);
        } 
        return true;
    } catch (err) {
        alert('Terjadi error saat update wishlist!');
        console.error(err);
        return false;
    }
}


async function deleteWishlist(id: number) {
    try {
        const res = await fetch(`${API_BASE_URL}/api/wishlist/${id}`, {
            method: 'DELETE',
        });

        if (!res.ok) throw new Error("Failed to delete wishlist!");
        return true;

    } catch (err) {
        alert('An error occured while deleting wishlist!');
        return false;
    }
}

export default function WishlistPage() {
    const [wishlistItems, setWishlistItems] = useState<Wishlist[]>([]);
    const [editingItem, setEditingItem] = useState<Wishlist | null>(null);
    const [show, setShow] = useState(false);

    const closeUpdateForm = () => setShow(false);
    const showUpdateForm = () => setShow(true);

    const refreshData = () => {
        getWishlists().then((data) => setWishlistItems(data));
    };

    useEffect(() => { refreshData(); }, []);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingItem) return;

        const formData = new FormData(e.currentTarget);
        const updatedCountry = formData.get("country")?.toString() || "";
        const updatedNotes = formData.get("notes")?.toString() || "";

        const success = await updateWishlist(editingItem.id, {
            country: updatedCountry,
            notes: updatedNotes
        });

        if (success) {
            closeUpdateForm();
            refreshData();
        }
    };

    return (
        <Container style={{maxWidth: '75%'}}>
            <div className="list-group mt-4 mb-4">
                <h1 className="text-center pb-4">Wishlist Saya</h1>
                {wishlistItems.length === 0 && (
                    <div className="text-center text-muted">
                        <p>Tidak ada wishlist. Tambahkan data terlebih dahulu.</p>
                    </div>
                )}

                {wishlistItems.map((item) => (
                    <a key={item.id}
                        className="list-group-item list-group-item-action flex-column align-items-start"
                    >
                        <div className="d-flex w-100 justify-content-between">
                            <h5 className="mb-1">{item.country}</h5>
                            <div>
                                <FontAwesomeIcon
                                    icon={faPencil}
                                    style={{ marginRight: '1rem', cursor: 'pointer' }}
                                    onClick={async () => {
                                        setEditingItem(item)
                                        showUpdateForm()
                                    }}
                                />
                                <FontAwesomeIcon
                                    icon={faTrash}
                                    style={{ marginRight: '1rem', cursor: 'pointer' }}
                                    onClick={async () => {
                                        if (confirm("Hapus wishlist ini?")) {
                                            const success = await deleteWishlist(item.id);
                                            if (success) refreshData();
                                        }
                                    }}
                                />
                                <FontAwesomeIcon
                                    icon={faCheck}
                                    style={{ cursor: 'pointer' }}
                                    onClick={async () => {
                                        const success = await updateWishlist(item.id, {
                                            is_visited: item.is_visited === 1 ? 0 : 1
                                        });
                                        if (success) refreshData();
                                    }}
                                />  
                            </div>
                        </div>

                        <p className="mb-1">{item.notes}</p>

                        <small className={item.is_visited === 1 ? 'text-success' : 'text-danger'}>
                            {item.is_visited === 1 ? "Sudah dikunjungi" : "Belum dikunjungi"}
                        </small>
                    </a>
                ))}
            </div>

            {/* modal */}
            <Modal show={show} onHide={closeUpdateForm}>
                <Form onSubmit={handleSubmit}>
                    <Modal.Header closeButton>
                        <Modal.Title>Modal heading</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form.Group className="mb-3" controlId="country">
                        <Form.Label>Nama Negara</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Nama Negara"
                            name="country"
                            autoFocus
                            defaultValue={editingItem?.country ?? ""}
                        />
                        </Form.Group>
                        <Form.Group
                            className="mb-3"
                            controlId="notes"
                        >
                            <Form.Label>Catatan Destinasi yang Ingin dikunjungi</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={3} 
                                placeholder="Catatan"
                                name="notes"
                                defaultValue={editingItem?.notes ?? ""}
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={closeUpdateForm}>  
                            Tutup
                        </Button>
                        <Button variant="primary" type="submit">
                            Simpan
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
} 