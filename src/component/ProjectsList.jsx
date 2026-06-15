import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Pagination from "./Pagination";
import ProjectItem from "./ProjectItem";
export default function ProjectsList({ projects }) {
  const [currentPage, setCurrentPage] = useState(0);
  const projectsPerPage = 5;
  const numberOfPages = projects.length / projectsPerPage;
  const projectsSliced = projects.slice(
    currentPage * projectsPerPage,
    Math.min(projects.length, (currentPage + 1) * projectsPerPage + 1),
  );

  return (
    <SafeAreaView style={styles.container}>
      <Pagination
        style={styles.pagination}
        currentPage={currentPage}
        numberOfPages={numberOfPages}
        onRightButtonPress={() => {
          if (currentPage < numberOfPages - 1) {
            setCurrentPage((currentPage) => currentPage + 1);
          }
        }}
        onLeftButtonPress={() => {
          if (currentPage > 0) {
            setCurrentPage((currentPage) => currentPage - 1);
          }
        }}
      />
      <ScrollView style={styles.scrollView}>
        {projectsSliced.map((project, id) => (
          <ProjectItem key={id} project={project} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: "10",
    justifyContent: "space-evenly",
  },
  pagination: {
    paddingTop: 10,
    position: "absolute",
  },
});
