package com.reach.crmservice.config;

import com.zaxxer.hikari.HikariDataSource;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.sql.DataSource;
import java.net.URI;

@Configuration
public class DataSourceConfig {

    @Value("${spring.datasource.url}")
    private String datasourceUrl;

    @Value("${spring.datasource.username:postgres}")
    private String datasourceUsername;

    @Value("${spring.datasource.password:postgres}")
    private String datasourcePassword;

    @Value("${DATABASE_URL:}")
    private String databaseUrl;

    @Bean
    public DataSource dataSource() {
        HikariDataSource dataSource = new HikariDataSource();
        DatabaseConnection connection = resolveConnection();
        dataSource.setJdbcUrl(connection.jdbcUrl());
        dataSource.setUsername(connection.username());
        dataSource.setPassword(connection.password());
        return dataSource;
    }

    private DatabaseConnection resolveConnection() {
        String url = databaseUrl == null || databaseUrl.isBlank() ? datasourceUrl : databaseUrl;
        if (url.startsWith("jdbc:postgresql://")) {
            return new DatabaseConnection(url, datasourceUsername, datasourcePassword);
        }
        if (url.startsWith("postgres://") || url.startsWith("postgresql://")) {
            return parseCloudPostgresUrl(url);
        }
        return new DatabaseConnection(datasourceUrl, datasourceUsername, datasourcePassword);
    }

    private DatabaseConnection parseCloudPostgresUrl(String rawUrl) {
        URI uri = URI.create(rawUrl);
        String[] userInfo = uri.getUserInfo() == null ? new String[]{"", ""} : uri.getUserInfo().split(":", 2);
        String username = userInfo.length > 0 ? userInfo[0] : datasourceUsername;
        String password = userInfo.length > 1 ? userInfo[1] : datasourcePassword;
        String jdbcUrl = "jdbc:postgresql://" + uri.getHost() + ":" + uri.getPort() + uri.getPath();
        if (uri.getQuery() != null && !uri.getQuery().isBlank()) {
            jdbcUrl += "?" + uri.getQuery();
        }
        return new DatabaseConnection(jdbcUrl, username, password);
    }

    private record DatabaseConnection(String jdbcUrl, String username, String password) {
    }
}
