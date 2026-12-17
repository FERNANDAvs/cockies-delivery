FROM tomcat:10.1-jre17
WORKDIR /usr/local/tomcat
COPY . /usr/local/tomcat/webapps/delivery
EXPOSE 8080
CMD ["catalina.sh", "run"]
