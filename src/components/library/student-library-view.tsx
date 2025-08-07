
'use client';

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, BookUp } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const allBooks = [
  {
    title: "The Pragmatic Programmer: Your Journey to Mastery",
    author: "David Thomas, Andrew Hunt",
    imageUrl: "https://placehold.co/150x220.png",
    status: "Available",
    hint: "book cover"
  },
  {
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    imageUrl: "https://placehold.co/150x220.png",
    status: "Checked Out",
    hint: "book cover"
  },
  {
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen, et al.",
    imageUrl: "https://placehold.co/150x220.png",
    status: "Available",
    hint: "book cover"
  },
  {
    title: "Design Patterns: Elements of Reusable Object-Oriented Software",
    author: "Erich Gamma, et al.",
    imageUrl: "https://placehold.co/150x220.png",
    status: "Available",
    hint: "book cover"
  },
  {
    title: "Structure and Interpretation of Computer Programs",
    author: "Harold Abelson, Gerald Jay Sussman",
    imageUrl: "https://placehold.co/150x220.png",
    status: "Checked Out",
    hint: "book cover"
  },
    {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    imageUrl: "https://placehold.co/150x220.png",
    status: "Available",
    hint: "book cover"
  },
];


export function StudentLibraryView() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(allBooks.slice(0,3));
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults(allBooks);
      setSearched(true);
      return;
    }

    const results = allBooks.filter(book => 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(results);
    setSearched(true);
  };
  
  const handleReserve = (bookTitle: string, status: string) => {
    if (status === 'Available') {
      toast({
        title: "Reservation Successful!",
        description: `"${bookTitle}" has been reserved under your name.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Reservation Failed",
        description: `"${bookTitle}" is currently checked out.`,
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Digital Library</CardTitle>
        <CardDescription>Search for books, journals, and other resources available in the UCP library.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex w-full max-w-xl items-center space-x-2">
          <Input 
            type="text" 
            placeholder="Search by title, author, or ISBN..." 
            className="flex-1"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <Button type="submit" onClick={handleSearch}>
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>
        <div className="mt-6">
          <h3 className="text-lg font-medium mb-4">
            {searched ? `Search Results for "${searchQuery}"` : "Featured Books"}
          </h3>
          {searchResults.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((book) => (
                <Card key={book.title}>
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <Image 
                      src={book.imageUrl} 
                      alt={book.title} 
                      width={150} 
                      height={220} 
                      className="rounded-md shadow-md mb-4"
                      data-ai-hint={book.hint}
                    />
                    <h4 className="font-semibold text-base leading-tight">{book.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{book.author}</p>
                    <Badge className="mt-3" variant={book.status === 'Available' ? 'secondary' : 'outline'}>
                      {book.status}
                    </Badge>
                     <Button 
                        className="mt-4 w-full" 
                        variant="outline"
                        onClick={() => handleReserve(book.title, book.status)}
                        disabled={book.status !== 'Available'}
                      >
                      <BookUp className="mr-2 h-4 w-4"/>
                      Reserve
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No books found matching your criteria.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
