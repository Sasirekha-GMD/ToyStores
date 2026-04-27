import React from 'react';
import { useMemo, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '@shared/hooks/useStore';
import ProductCard from '@shared/components/ProductCard';
import { ArrowLeft } from 'lucide-react';

import softToys from '@user/data/softToys';
import educationalToys from '@user/data/educationalToys';
import electronicToys from '@user/data/electronicToys';
import woodenToys from '@user/data/woodenToys';

const categoryMap = {
    'soft-toys': {
        title: 'Soft Toys',
        data: softToys
    },
    'educational-toys': {
        title: 'Educational Toys',
        data: educationalToys
    },
    'electronic-toys': {
        title: 'Electronic Toys',
        data: electronicToys
    },
    'wooden-toys': {
        title: 'Wooden Toys',
        data: woodenToys
    },
};

const normalizeProductImages = (products) =>
  products.map((product) => {
    const resolvedImage =
      product.image ||
      product.image_url ||
      product.variants?.[0]?.image_url ||
      product.variants?.[0]?.gallery_images?.[0] ||
      "";

    return {
      ...product,
      image: resolvedImage,
      image_url: resolvedImage,
      variants: (product.variants || []).map((variant) => ({
        ...variant,
        image_url: variant.image_url || resolvedImage,
        gallery_images:
          variant.gallery_images?.length > 0
            ? variant.gallery_images
            : [resolvedImage],
      })),
    };
  });

export default function CategoryProductsPage() {
    const { slug } = useParams();
    const navigate = useNavigate();

    const { searchTerm } = useStore();

    const [currentPage, setCurrentPage] = useState(1);
    const PRODUCTS_PER_PAGE = 12;

    const categoryInfo = categoryMap[slug];

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, slug]);

    const allProducts = useMemo(() => {
        if (!categoryInfo) return [];
        const normalized = normalizeProductImages(categoryInfo.data).map(p => ({
            ...p,
            id: String(p.id),
            name: p.name || p.title || 'Toy'
        }));
        
        return normalized;
    }, [categoryInfo]);


    const filteredProducts = allProducts.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * PRODUCTS_PER_PAGE,
        currentPage * PRODUCTS_PER_PAGE
    );

    if (!categoryInfo) {
        return (
            <div className="min-h-screen flex items-center justify-center text-center px-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-3">Category not found</h2>
                    <button
                        onClick={() => navigate('/')}
                        className="px-5 py-2.5 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
                    >
                        Go Home
                    </button>
                </div>
            </div>
        );

    }

    return (
        <div className="min-h-screen bg-orange-50/30">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-12 ">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 ">
                    <div>
                        <button
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center mt-20 gap-2 px-4 py-2.5 rounded-2xl border-2 border-orange-200 text-orange-600 font-semibold hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm"
                        >
                            <ArrowLeft size={18} /> Back
                        </button>
                        <h1 className="font-display text-3xl md:text-4xl text-gray-800 mt-10">
                            {categoryInfo.title}
                        </h1>
                        <p className="text-gray-500 mt-2">
                            Showing {paginatedProducts.length} of {filteredProducts.length} products
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {paginatedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {filteredProducts.length > PRODUCTS_PER_PAGE && (
                    <div className="flex justify-center items-center gap-4 mt-12">
                        <button
                            onClick={() => {
                                setCurrentPage(prev => Math.max(prev - 1, 1));
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            disabled={currentPage === 1}
                            className="px-6 py-2 rounded-xl border-2 border-orange-200 text-orange-600 font-bold hover:bg-orange-500 hover:text-white disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-orange-600 transition-all shadow-sm"
                        >
                            Previous
                        </button>
                        <span className="font-bold text-gray-700 bg-white px-4 py-2 rounded-xl border border-orange-100 shadow-sm">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={() => {
                                setCurrentPage(prev => Math.min(prev + 1, totalPages));
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            disabled={currentPage === totalPages}
                            className="px-6 py-2 rounded-xl border-2 border-orange-200 text-orange-600 font-bold hover:bg-orange-500 hover:text-white disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-orange-600 transition-all shadow-sm"
                        >
                            Next
                        </button>
                    </div>
                )}

                {filteredProducts.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-gray-500 text-lg">No products found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}