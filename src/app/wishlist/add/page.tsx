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

async function addWishlist(id: number, updatedData: Partial<Wishlist>) {
    
}

export default function WishlistPage() {
    const [editingItem, setEditingItem] = useState<Wishlist | null>(null);

    return (
        <Container style={{maxWidth: '75%'}}>

        </Container>
    );
} 