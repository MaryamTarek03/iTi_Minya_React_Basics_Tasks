type Props = {
  href: string;
  src: string;
  alt: string;
  classes?: string;
};

const Logo = (props: Props) => {
  const { href, src, alt, classes } = props;
  return (
    <a href={href} target="_blank">
      <img src={src} className={`logo ${classes}`} alt={alt} />
    </a>
  );
};

export default Logo;
