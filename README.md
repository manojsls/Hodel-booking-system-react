#The Wild Oasis – Full Stack Hotel Booking Management System

Developed a full-stack hotel booking and management platform consisting of a React.js-based admin dashboard and a Next.js customer-facing booking website, integrated with a centralized Supabase backend.

Admin Dashboard (React.js): Implemented cabin and booking management, employee administration, dashboard analytics, revenue tracking, room availability, check-in/check-out operations, breakfast services, and payment tracking. Used Redux Toolkit, React Query, React Router, Context API, Styled Components, and reusable React Hooks. Implemented searching, sorting, pagination, toast notifications, and error handling.

Customer Website (Next.js): Developed customer registration, authentication, profile management, cabin listings, featured cabins, cabin details, availability checking, reservation management, and booking cost calculation. Implemented App Router, SSR, nested routing, Tailwind CSS, middleware-based route protection, caching, and cache revalidation.

Backend & Database (Supabase): Integrated PostgreSQL database, Supabase Authentication, Row Level Security (RLS), role-based access control, and Storage Buckets for secure user management, booking operations, and cabin image storage.


1. Admin Dashboard – React.js
Technology Stack: React.js, Styled Components, Redux Toolkit, React Router, React Query (TanStack Query), Context API, React Hooks.

Developed an admin dashboard to manage hotel operations, cabin inventory, bookings, guests, employees, and revenue.

Key Features:
- Dashboard & Analytics: Monitor total bookings, sales, revenue, room availability, check-ins, check-outs, and recent reservations.
- Cabin Management: Add, update, delete, and manage cabin details, pricing, discounts, capacity, and images.
- Booking Management: Manage reservations, booking status, guest details, check-in/check-out, breakfast services, and payment tracking.
- Reports & Analytics: Display sales statistics, reservation trends, and performance charts.
- Employee Management: Create employee accounts, manage profiles, and control dashboard access.
- Data Management: Implement searching, sorting, filtering, and pagination for efficient data handling.
- UI & State Management: Use Redux Toolkit and Context API for application state, React Query for server-state management, and reusable layouts and components.
- User Experience: Implement toast notifications, loading states, error handling, and custom React Hooks.


2. Customer Booking Website – Next.js
Technology Stack: Next.js, App Router, Server-Side Rendering (SSR), Tailwind CSS, Context API, NextAuth.js, Next.js Middleware.

Developed a customer-facing hotel booking website that allows users to explore cabins, check availability, manage their profiles, and make reservations.

Key Features:
- Homepage: Display featured cabins, hotel information, facilities, and amenities.
- Cabin Listing & Details: Browse cabins, view descriptions, images, pricing, facilities, and maximum guest capacity.
- Availability & Booking: Check cabin availability, select check-in/check-out dates, choose the number of guests, and calculate booking costs.
- Reservation Management: Submit booking requests, confirm reservations, and view booking details.
- Customer Authentication: Implement registration, login, logout, and profile management.
- Rendering & Performance: Use Next.js App Router, nested routing, SSR, caching, and cache revalidation.
- Access Control: Implement middleware-based route protection and authenticated customer access.

3. Backend & Database – Supabase
Technology Stack: Supabase PostgreSQL, Supabase Auth, Supabase Storage, Row Level Security (RLS).

Both applications integrate with a centralized Supabase backend.

Key Features:
- Database Management: Store and manage users, employee profiles, cabins, guests, bookings, and payment records.
- Authentication: Handle user registration, login, logout, and session management.
- Authorization: Implement role-based access control for administrators, employees, and customers.
- Row Level Security (RLS): Secure database access and restrict records based on user roles and ownership.
- File Storage: Use Supabase Storage Buckets for cabin images and other uploaded files.
- Data Integration: Provide secure database access and synchronized booking information across both applications.


4. Technology Stack Summary
Category	Technologies
Admin Frontend	React.js
Admin Styling	Styled Components
Admin State Management	Redux Toolkit, Context API
Admin Routing	React Router
API & Server State	React Query
Customer Frontend	Next.js
Customer Routing	App Router, Nested Routes
Customer Styling	Tailwind CSS
Rendering	SSR
Authentication	Supabase Auth / NextAuth.js
Backend & Database	Supabase, PostgreSQL
Security	RLS, Middleware
File Storage	Supabase Storage
Performance	Next.js Caching, Cache Revalidation
