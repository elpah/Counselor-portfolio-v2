const Footer = () => {
  return (
    <footer className="bg-foreground/5 py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Bless Kofi Asiedu. Licensed Professional Counsellor.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Licensed with the Ghana Psychology Council
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
