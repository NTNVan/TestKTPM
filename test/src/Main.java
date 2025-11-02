import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        final int N = 100;
        String[] questions = new String[N];
        String[] answers = new String[N];

        // Generate 100 short Q&A programmatically (simple arithmetic)
        for (int i = 1; i <= N; i++) {
            questions[i - 1] = "Question " + i + ": What is " + i + " + " + i + "?";
            answers[i - 1] = String.valueOf(i + i);
        }

        boolean[] correct = new boolean[N];
        String[] userAnswers = new String[N];

        System.out.println("Quiz: 100 questions. Please type short answers and press Enter.");

        for (int i = 0; i < N; i++) {
            System.out.println();
            System.out.println(questions[i]);
            System.out.print("Your answer: ");
            String ua = sc.nextLine().trim();
            userAnswers[i] = ua;
            if (answers[i].equalsIgnoreCase(ua)) {
                correct[i] = true;
            } else {
                correct[i] = false;
            }
        }

        int total = 0;
        for (boolean b : correct) if (b) total++;

        System.out.println();
        System.out.printf("You got %d / %d correct.%n", total, N);

        if (total == N) {
            System.out.println("Perfect score! Well done.");
            sc.close();
            return;
        }

        System.out.println();
        System.out.println("List of incorrect answers (your answer -> correct answer):");
        List<Integer> incorrectIdx = new ArrayList<>();
        for (int i = 0; i < N; i++) {
            if (!correct[i]) {
                incorrectIdx.add(i);
                System.out.printf("%d) %s%n   You: %s%n   Correct: %s%n", i + 1, questions[i],
                        userAnswers[i].isEmpty() ? "<empty>" : userAnswers[i], answers[i]);
            }
        }

        System.out.println();
        System.out.print("Do you want to retry the incorrect questions now? (y/n): ");
        String retry = sc.nextLine().trim().toLowerCase();
        if (retry.equals("y") || retry.equals("yes")) {
            for (Integer idx : incorrectIdx) {
                System.out.println();
                System.out.println(questions[idx]);
                System.out.print("Your answer: ");
                String ua = sc.nextLine().trim();
                userAnswers[idx] = ua;
                if (answers[idx].equalsIgnoreCase(ua)) {
                    if (!correct[idx]) {
                        correct[idx] = true;
                        System.out.printf("Correct! Question %d fixed.%n", idx + 1);
                    }
                } else {
                    System.out.printf("Still incorrect. Correct answer: %s%n", answers[idx]);
                }
            }
            total = 0;
            for (boolean b : correct) if (b) total++;
            System.out.println();
            System.out.printf("Final score after retry: %d / %d correct.%n", total, N);
        } else {
            System.out.println("Review the correct answers above to learn from mistakes.");
        }

        System.out.println("Thank you for taking the quiz.");
        sc.close();
    }
}
