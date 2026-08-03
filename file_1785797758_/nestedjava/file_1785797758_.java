import java.io.*;
import java.sql.*;
import java.lang.reflect.*;

public class Test {
    public static void main(String[] args) throws Exception {
        // Obtain user input from program arguments (insecure if not validated)
        String userInput = args.length > 0 ? args[0] : "1";

        // Issue: SQL Injection vulnerability using Statement concatenation.
        Connection conn = DriverManager.getConnection("jdbc:mysql://localhost/testdb", "user", "password");
        Statement stmt = conn.createStatement();
        String query = "SELECT * FROM users WHERE id = " + userInput;
        ResultSet rs = stmt.executeQuery(query);
        while (rs.next()) {
            System.out.println("User: " + rs.getString("username"));
        }
        rs.close();
        stmt.close();
        conn.close();

        // Issue: Command Injection vulnerability using unsanitized input in Runtime.exec.
        Runtime.getRuntime().exec("ls " + userInput);

        // Issue: Insecure deserialization vulnerability.
        FileInputStream fis = new FileInputStream(userInput);
        ObjectInputStream ois = new ObjectInputStream(fis);
        Object deserializedObject = ois.readObject();
        ois.close();
        fis.close();

        // Issue: Hardcoded credentials.
        String username = "admin";
        String password = "admin123";
        System.out.println("Hardcoded credentials: " + username + "/" + password);

        // Issue: Unsafe reflection usage by instantiating a class based on untrusted input.
        Class<?> clazz = Class.forName(userInput);
        Object instance = clazz.getDeclaredConstructor().newInstance();
        System.out.println("Created instance: " + instance.toString());
    }
}
