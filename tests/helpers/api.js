export async function createRoomConflictDraft(api, data) {
  const response = await api.post('/api/schedules/drafts', {
    data: {
      name: `Conflict Draft ${data.suffix}`,
      semester: data.semester,
      sections: [
        {
          courseOfferingId: data.firstOffering.id,
          courseCode: data.firstCourseCode,
          sectionNumber: 1,
          instructorId: data.firstInstructor.id,
          instructorName: data.firstInstructor.name,
          roomId: data.room.id,
          roomNumber: data.room.roomNumber,
          day: 'Monday',
          timeBlock: data.block,
        },
        {
          courseOfferingId: data.secondOffering.id,
          courseCode: data.secondCourseCode,
          sectionNumber: 1,
          instructorId: data.secondInstructor.id,
          instructorName: data.secondInstructor.name,
          roomId: data.room.id,
          roomNumber: data.room.roomNumber,
          day: 'Monday',
          timeBlock: data.block,
        },
      ],
    },
  })

  if (!response.ok()) throw new Error(`Create conflict draft failed (${response.status()}): ${await response.text()}`)
  return response.json()
}
