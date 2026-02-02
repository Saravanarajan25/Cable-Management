-- Create homes table for customer data
CREATE TABLE public.homes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  home_id INTEGER NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  set_top_box_id TEXT NOT NULL,
  monthly_amount DECIMAL(10,2) NOT NULL DEFAULT 200.00,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create payments table for tracking monthly payments
CREATE TABLE public.payments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  home_id INTEGER NOT NULL REFERENCES public.homes(home_id) ON DELETE CASCADE,
  month INTEGER NOT NULL CHECK (month >= 1 AND month <= 12),
  year INTEGER NOT NULL CHECK (year >= 2020),
  status TEXT NOT NULL DEFAULT 'unpaid' CHECK (status IN ('paid', 'unpaid')),
  paid_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(home_id, month, year)
);

-- Enable Row Level Security
ALTER TABLE public.homes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Create policies for authenticated users (cable operators)
CREATE POLICY "Authenticated users can view all homes" 
ON public.homes 
FOR SELECT 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can insert homes" 
ON public.homes 
FOR INSERT 
TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can update homes" 
ON public.homes 
FOR UPDATE 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can delete homes" 
ON public.homes 
FOR DELETE 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can view all payments" 
ON public.payments 
FOR SELECT 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can insert payments" 
ON public.payments 
FOR INSERT 
TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can update payments" 
ON public.payments 
FOR UPDATE 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can delete payments" 
ON public.payments 
FOR DELETE 
TO authenticated
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_homes_updated_at
BEFORE UPDATE ON public.homes
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_payments_updated_at
BEFORE UPDATE ON public.payments
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_homes_home_id ON public.homes(home_id);
CREATE INDEX idx_payments_home_id ON public.payments(home_id);
CREATE INDEX idx_payments_month_year ON public.payments(month, year);
CREATE INDEX idx_payments_status ON public.payments(status);

-- Insert sample data for testing
INSERT INTO public.homes (home_id, customer_name, phone, set_top_box_id, monthly_amount) VALUES
(1, 'Rajesh Kumar', '9876543210', 'STB001', 200.00),
(2, 'Priya Sharma', '9876543211', 'STB002', 200.00),
(3, 'Amit Patel', '9876543212', 'STB003', 250.00),
(4, 'Sunita Devi', '9876543213', 'STB004', 200.00),
(5, 'Vikram Singh', '9876543214', 'STB005', 300.00),
(10, 'Meera Gupta', '9876543215', 'STB010', 200.00),
(15, 'Rahul Verma', '9876543216', 'STB015', 250.00),
(20, 'Anita Joshi', '9876543217', 'STB020', 200.00),
(25, 'Suresh Yadav', '9876543218', 'STB025', 200.00),
(30, 'Kavita Reddy', '9876543219', 'STB030', 300.00),
(35, 'Deepak Mishra', '9876543220', 'STB035', 200.00),
(40, 'Pooja Agarwal', '9876543221', 'STB040', 250.00),
(45, 'Manoj Tiwari', '9876543222', 'STB045', 200.00),
(50, 'Neha Saxena', '9876543223', 'STB050', 200.00);