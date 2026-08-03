# Use a base image without specifying version - security issue
FROM ubuntu

# Run as root by default - security issue
# Missing USER directive

# Update and install packages without cleanup - security issue
RUN apt-get update && apt-get install -y     python3     python3-pip     nginx     curl     vim     sudo

# Install packages without version pinning - security issue
RUN pip3 install flask requests pymysql boto3

# Add wildcard to .dockerignore - security issue
# COPY . .

# Copy application code
COPY . /app
WORKDIR /app

# Hardcoded credentials - security issue
ENV DB_USER="admin"
ENV DB_PASSWORD="Password123!"
ENV AWS_ACCESS_KEY="AKIAIOSFODNN7EXAMPLE"
ENV AWS_SECRET_KEY="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"

# Expose multiple ports - security issue
EXPOSE 22 80 443 3306

# Give excessive permissions - security issue
RUN chmod -R 777 /app
RUN chmod 4755 /usr/bin/sudo

# Add unnecessary packages with vulnerabilities - security issue
RUN apt-get install -y openssh-server

# Start SSH service - security issue
RUN service ssh start

# Use ADD instead of COPY for remote URLs - security issue
ADD https://example.com/package.tar.gz /tmp/

# No health check - security issue
# HEALTHCHECK CMD curl --fail http://localhost:80/ || exit 1

# No specific user to run the application - security issue
# Run with sudo capabilities - security issue
CMD ["sudo", "python3", "app.py"]

# Use latest tag - security issue
# FROM ubuntu:latest
