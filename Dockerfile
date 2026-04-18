FROM php:7.4-apache

# Enable Apache mod_rewrite for nice URLs if needed
RUN a2enmod rewrite

# Install required PHP extensions for MySQL connection
RUN docker-php-ext-install pdo pdo_mysql mysqli

# Copy the entire project into the Apache document root
COPY . /var/www/html/

# Ensure appropriate permissions
RUN chown -R www-data:www-data /var/www/html/
RUN chmod -R 755 /var/www/html/
