import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Pagination from "./Pagination";
import ProjectItem from "./ProjectItem";
export default function ProjectsList({ projects }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [projectsPerPage, setProjectsPerPage] = useState(5);
  const numberOfPages = projects.length / projectsPerPage;
  const projectsSliced = projects.slice(
    (currentPage - 1) * 5 + 1,
    currentPage + projectsPerPage * currentPage,
  );

  return (
    <SafeAreaView style={styles.container}>
      <Pagination
        style={styles.pagination}
        currentPage={currentPage}
        numberOfPages={numberOfPages}
        onRightButtonPress={() => {
          if (currentPage < numberOfPages) {
            setCurrentPage((currentPage) => currentPage + 1);
          }
        }}
        onLeftButtonPress={() => {
          if (currentPage > 1) {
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
    display: "flex",
    gap: "10",
  },
  pagination: {
    paddingTop: 10,
    position: "absolute",
  },
});
