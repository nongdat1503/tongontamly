const QUESTIONS = [
  {
    "number": 1,
    "question": "Uy tín của giáo viên được xây dựng chủ yếu từ:",
    "options": [
      "Khả năng duy trì kỷ luật và tổ chức lớp học",
      "Khả năng quyết đoán và bảo vệ quan điểm chuyên môn",
      "Năng lực chuyên môn, phẩm chất và ứng xử sư phạm",
      "Mức độ nghiêm túc trong giao nhiệm vụ và đánh giá"
    ],
    "answer": 2,
    "explanation": "Uy tín chân chính kết hợp năng lực nghề nghiệp và phẩm chất, không chỉ dựa vào quyền lực.",
    "source": "1-50.docx",
    "id": 1,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 2,
    "question": "Một học sinh lần đầu quan sát mô hình tim người. Ban đầu em chỉ nhận biết màu sắc, hình dạng và vị trí các buồng tim. Sau khi nghe giáo viên giải thích, em hiểu được vì sao thành thất trái dày hơn thất phải. Quá trình nhận thức của học sinh diễn ra theo trình tự nào?",
    "options": [
      "Cảm giác → Tư duy → Tri giác",
      "Tri giác → Tư duy",
      "Tri giác → Trí nhớ → Tư duy",
      "Cảm giác → Tri giác → Trí nhớ"
    ],
    "answer": 1,
    "explanation": "Quan sát mô hình tạo hình ảnh tri giác; giải thích nguyên nhân đòi hỏi tư duy.",
    "source": "1-50.docx",
    "id": 2,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 3,
    "question": "Sau bài thuyết trình nhóm, giáo viên yêu cầu học sinh tự đánh giá kết quả, xác định điểm mạnh và lập kế hoạch cải thiện. Biện pháp này trực tiếp phát triển:",
    "options": [
      "Khả năng tự đánh giá",
      "Tự điều chỉnh học tập",
      "Tư duy phản biện",
      "Động cơ thành tích"
    ],
    "answer": 1,
    "explanation": "Tự đánh giá rồi lập kế hoạch cải thiện là một chu trình tự điều chỉnh.",
    "source": "1-50.docx",
    "id": 3,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 4,
    "question": "Ý nào giải thích đầy đủ nhất tính chủ thể của hình ảnh tâm lý?",
    "options": [
      "Mỗi cá nhân sống trong một môi trường khác nhau",
      "Mỗi cá nhân có những mối quan hệ xã hội khác nhau",
      "Mỗi cá nhân có mức độ tích cực hoạt động khác nhau",
      "Hình ảnh tâm lý phụ thuộc vào đặc điểm hệ thần kinh, hoàn cảnh sống, vốn kinh nghiệm và tính tích cực của mỗi cá nhân"
    ],
    "answer": 3,
    "explanation": "Cùng kích thích nhưng kinh nghiệm, hoàn cảnh và hoạt động khác nhau tạo hình ảnh khác nhau.",
    "source": "1-50.docx",
    "id": 4,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 5,
    "question": "Câu tục ngữ “Một con ngựa đau, cả tàu bỏ cỏ” thể hiện quy luật nào của đời sống tình cảm?",
    "options": [
      "Quy luật di chuyển",
      "Quy luật tương phản",
      "Quy luật lây lan",
      "Quy luật pha trộn"
    ],
    "answer": 2,
    "explanation": "Cảm xúc của một thành viên truyền sang các thành viên khác.",
    "source": "1-50.docx",
    "id": 5,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 6,
    "question": "Một sinh viên thường học thuộc từng câu trong giáo trình nhưng nhanh chóng quên sau kỳ thi. Khi chuyển sang lập sơ đồ, tự đặt câu hỏi, liên hệ kiến thức với ví dụ thực tế và trao đổi với bạn học, sinh viên ghi nhớ lâu hơn. Cách giải thích phù hợp nhất là:",
    "options": [
      "Ghi nhớ chỉ phụ thuộc vào số lần lặp lại tài liệu",
      "Ghi nhớ có ý nghĩa, hoạt động tích cực và giao tiếp làm tăng hiệu quả lĩnh hội tài liệu",
      "Trí nhớ của sinh viên được quyết định hoàn toàn bởi yếu tố di truyền",
      "Trao đổi với người khác làm giảm vai trò của hoạt động cá nhân"
    ],
    "answer": 1,
    "explanation": "Liên hệ ý nghĩa và xử lý tích cực giúp tạo nhiều liên kết để tái hiện.",
    "source": "1-50.docx",
    "id": 6,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 7,
    "question": "Giáo viên giao bài tập quá khó, không hướng dẫn, khiến phần lớn học sinh bỏ cuộc. Điều chỉnh nào phù hợp nhất với vùng phát triển gần?",
    "options": [
      "Giảm độ khó của toàn bộ nhiệm vụ",
      "Cho học sinh làm việc theo nhóm hỗ trợ",
      "Chia nhỏ nhiệm vụ, gợi ý và giảm dần hỗ trợ",
      "Cung cấp bài mẫu để học sinh làm theo"
    ],
    "answer": 2,
    "explanation": "Giàn giáo giúp hoàn thành nhiệm vụ vượt nhẹ năng lực hiện tại rồi được rút dần.",
    "source": "1-50.docx",
    "id": 7,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 8,
    "question": "Trong học tập hợp tác, học sinh giỏi làm phần lớn công việc, học sinh yếu ít tham gia nhưng điểm nhóm tăng. Kết luận nào hợp lý nhất?",
    "options": [
      "Hoạt động đạt mục tiêu vì kết quả nhóm tăng",
      "Hoạt động hiệu quả nhưng phân công chưa cân bằng",
      "Hoạt động đạt một phần mục tiêu nhưng thiếu trách nhiệm cá nhân",
      "Hoạt động cần bổ sung tự đánh giá cuối giờ"
    ],
    "answer": 2,
    "explanation": "Điểm nhóm không chứng minh mọi thành viên đều học; cần trách nhiệm cá nhân.",
    "source": "1-50.docx",
    "id": 8,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 9,
    "question": "Đầu năm lớp 6, L. đạt kết quả khá môn Toán. Tuy nhiên, sau nhiều lần điểm thấp, em thường nói: “Em học cũng không làm được đâu” và bắt đầu né tránh làm bài tập. Biện pháp nào phù hợp nhất?",
    "options": [
      "Giao cho L. những bài tập có độ khó tăng dần để em quen với yêu cầu của chương trình mới",
      "Hướng dẫn L. học cùng một bạn khá hơn để tăng cơ hội được hỗ trợ và tạo động lực học tập",
      "Thiết kế các nhiệm vụ vừa sức, giúp L. trải nghiệm thành công từng bước, kết hợp phản hồi tích cực để củng cố niềm tin vào khả năng của bản thân",
      "Giảm yêu cầu đánh giá trong một thời gian để L. bớt áp lực và lấy lại hứng thú học tập"
    ],
    "answer": 2,
    "explanation": "Thành công vừa sức và phản hồi củng cố niềm tin tự hiệu quả.",
    "source": "1-50.docx",
    "id": 9,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 10,
    "question": "Một người mẹ vừa giặt quần áo bằng nước lạnh, sau đó sờ lên trán con và cảm thấy trán con rất nóng, nhưng đo nhiệt độ thì trẻ không sốt. Hiện tượng này thể hiện:",
    "options": [
      "Quy luật ngưỡng cảm giác",
      "Quy luật tác động lẫn nhau giữa các cảm giác",
      "Quy luật thích ứng của cảm giác",
      "Tính ổn định của tri giác"
    ],
    "answer": 1,
    "explanation": "Tài liệu đánh dấu B; cũng có thể giải thích bằng thích ứng nhiệt và tương phản nhiệt, nên cần đối chiếu giảng viên.",
    "source": "1-50.docx",
    "id": 10,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung",
    "flag": true
  },
  {
    "number": 11,
    "question": "Một tình huống muốn làm nảy sinh tư duy phải có đặc điểm nào sau đây?",
    "options": [
      "Hoàn toàn quen thuộc và đã có sẵn cách giải quyết",
      "Chứa vấn đề mà hiểu biết và phương pháp cũ chưa thể giải quyết trực tiếp",
      "Không có liên hệ với kinh nghiệm của cá nhân",
      "Không cần cá nhân nhận thức được vấn đề"
    ],
    "answer": 1,
    "explanation": "Tư duy nảy sinh khi cách giải cũ không đủ nhưng cá nhân nhận thức được vấn đề.",
    "source": "1-50.docx",
    "id": 11,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 12,
    "question": "Một nhiệm vụ quan trọng của giáo dục THPT là giúp học sinh:",
    "options": [
      "Củng cố kiến thức và thích nghi với yêu cầu học tập mới",
      "Hoàn thiện kiến thức để đáp ứng các kỳ thi chuyển tiếp",
      "Phát triển năng lực tự học, tự định hướng và lựa chọn nghề nghiệp",
      "Mở rộng hiểu biết và tăng cường tham gia hoạt động xã hội"
    ],
    "answer": 2,
    "explanation": "THPT hướng tới tự chủ và chuẩn bị lựa chọn tương lai.",
    "source": "1-50.docx",
    "id": 12,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 13,
    "question": "Trong giờ Ngữ văn lớp 7C, khi cô giáo mời phát biểu, H. liên tục cúi mặt và nói nhỏ: “Em sợ các bạn sẽ cười nếu em trả lời sai. Chắc mọi người đều đang nhìn em.” Biện pháp nào của giáo viên phù hợp nhất?",
    "options": [
      "Giảm mức độ khó của câu hỏi, cho H. chuẩn bị trước rồi khuyến khích em chia sẻ khi đã sẵn sàng",
      "Động viên H. mạnh dạn phát biểu, đồng thời giải thích với cả lớp rằng việc trả lời sai là bình thường trong học tập",
      "Tạo môi trường tâm lý an toàn, lựa chọn hình thức hỗ trợ phù hợp, sau đó từng bước khuyến khích H. tham gia và xem sai sót là cơ hội học tập",
      "Tạm thời hạn chế gọi H. phát biểu trước lớp, ưu tiên quan sát thêm để tránh làm em căng thẳng"
    ],
    "answer": 2,
    "explanation": "An toàn tâm lý và tham gia từng bước giúp giảm sợ bị đánh giá.",
    "source": "1-50.docx",
    "id": 13,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 14,
    "question": "Quân, học sinh lớp 12A, biết cần ôn thi nhưng liên tục xem video ngắn, học dồn vào ban đêm và thường xuyên mệt mỏi. Em đã lập nhiều thời gian biểu nhưng đều bỏ dở. Giải pháp nào toàn diện nhất?",
    "options": [
      "Thiết kế lại thời gian biểu theo từng khung giờ cụ thể hơn",
      "Giới hạn điện thoại và cố định thời gian đi ngủ mỗi ngày",
      "Xác định tác nhân phân tán, chia nhỏ mục tiêu và theo dõi cùng người hỗ trợ",
      "Tăng số lần kiểm tra để duy trì áp lực và nhịp độ học tập"
    ],
    "answer": 2,
    "explanation": "Can thiệp cả tác nhân xao nhãng, mục tiêu và theo dõi thực hiện.",
    "source": "1-50.docx",
    "id": 14,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 15,
    "question": "Sự suy giảm động cơ học tập khi chuyển lên THCS chủ yếu được giải thích bởi:",
    "options": [
      "Khối lượng và mức độ khó của nội dung học tập tăng lên, trong khi học sinh chưa kịp điều chỉnh phương pháp học",
      "Sự không tương thích giữa nhu cầu phát triển về tự chủ, năng lực và gắn kết của học sinh với đặc điểm môi trường học tập",
      "Ảnh hưởng ngày càng mạnh của nhóm bạn khiến học sinh giảm sự quan tâm đối với các nhiệm vụ học tập",
      "Sự thay đổi mục tiêu học tập từ hứng thú khám phá sang chú trọng nhiều hơn đến điểm số và thành tích"
    ],
    "answer": 1,
    "explanation": "Theo lý thuyết tự quyết, tự chủ, năng lực và gắn kết hỗ trợ động cơ nội tại.",
    "source": "1-50.docx",
    "id": 15,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 16,
    "question": "Theo Leontiev, yếu tố khởi nguồn của hoạt động học là:",
    "options": [
      "Nhiệm vụ học tập",
      "Động cơ học tập",
      "Hành động học tập",
      "Kết quả học tập"
    ],
    "answer": 1,
    "explanation": "Động cơ thúc đẩy hoạt động; mục đích định hướng hành động.",
    "source": "1-50.docx",
    "id": 16,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 17,
    "question": "Cơ chế chủ yếu của sự hình thành và phát triển tâm lý người là:",
    "options": [
      "Sự chín muồi tự nhiên của cơ thể",
      "Sự lĩnh hội nền văn hóa – xã hội",
      "Sự di truyền các đặc điểm tâm lý",
      "Sự thích nghi sinh học với môi trường"
    ],
    "answer": 1,
    "explanation": "Tâm lý người phát triển qua lĩnh hội kinh nghiệm văn hóa xã hội.",
    "source": "1-50.docx",
    "id": 17,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 18,
    "question": "Một sinh viên chuẩn bị thuyết trình. Trong quá trình trình bày, sinh viên liên tục điều chỉnh tốc độ nói, thay đổi ngữ điệu khi thấy người nghe mất tập trung và chủ động bỏ qua một số nội dung để đảm bảo thời gian. Hoạt động trên phản ánh rõ nhất chức năng nào của ý thức?",
    "options": [
      "Chức năng nhận thức",
      "Chức năng định hướng",
      "Chức năng điều khiển và điều chỉnh hoạt động",
      "Chức năng phản ánh"
    ],
    "answer": 2,
    "explanation": "Thay đổi cách trình bày theo phản hồi là điều khiển và điều chỉnh.",
    "source": "1-50.docx",
    "id": 18,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 19,
    "question": "Theo Vygotsky, nhiệm vụ học tập có giá trị phát triển nhất khi nằm trong:",
    "options": [
      "Mức độ học sinh đã thực hiện thành thạo",
      "Vùng phát triển gần của học sinh",
      "Mức độ vượt xa khả năng hiện tại",
      "Phạm vi kiến thức học sinh đã ghi nhớ"
    ],
    "answer": 1,
    "explanation": "Vùng phát triển gần là khoảng giữa khả năng độc lập và khả năng có hỗ trợ.",
    "source": "1-50.docx",
    "id": 19,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 20,
    "question": "Tâm lý người là:",
    "options": [
      "Sản phẩm do não tự tạo ra, tương tự như gan tiết ra mật",
      "Sản phẩm của một lực lượng siêu nhiên",
      "Sự phản ánh hiện thực khách quan vào não người thông qua lăng kính chủ quan",
      "Sự sao chép nguyên vẹn thế giới khách quan vào não người"
    ],
    "answer": 2,
    "explanation": "Theo quan điểm giáo trình, tâm lý là hình ảnh chủ quan của hiện thực khách quan.",
    "source": "1-50.docx",
    "id": 20,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 21,
    "question": "Sự phát triển chưa đồng bộ giữa hạch hạnh nhân và vỏ não trước trán góp phần giải thích hiện tượng nào ở học sinh THCS?",
    "options": [
      "Học sinh dễ nhận biết cảm xúc nhưng gặp khó khăn khi diễn đạt cảm xúc bằng ngôn ngữ phù hợp",
      "Học sinh có thể phản ứng cảm xúc nhanh và mạnh trong khi khả năng kiểm soát, cân nhắc hậu quả chưa hoàn thiện",
      "Học sinh thường ưu tiên những quyết định dựa trên suy luận logic hơn những quyết định chịu ảnh hưởng của cảm xúc",
      "Học sinh có khả năng kiểm soát hành vi tốt trong tình huống quen thuộc nhưng ít chịu ảnh hưởng của áp lực xã hội"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Học sinh có thể phản ứng cảm xúc nhanh và mạnh trong khi khả năng kiểm soát, cân nhắc hậu quả chưa hoàn thiện.",
    "source": "1-50.docx",
    "id": 21,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 22,
    "question": "Ý nào sau đây không phải là đặc điểm của hoạt động chủ đạo?",
    "options": [
      "Làm xuất hiện và phát triển những dạng hoạt động mới",
      "Là hoạt động mà cá nhân yêu thích và dành nhiều thời gian nhất",
      "Làm hình thành hoặc tổ chức lại các quá trình và thuộc tính tâm lý",
      "Quy định những biến đổi tâm lý chủ yếu trong một giai đoạn phát triển"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Là hoạt động mà cá nhân yêu thích và dành nhiều thời gian nhất.",
    "source": "1-50.docx",
    "id": 22,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 23,
    "question": "Một học sinh lớp 10 giải được bài khi có giáo viên hỗ trợ nhưng không biết chọn chiến lược khi làm một mình. Em vẫn tin mình có thể tiến bộ. Can thiệp phù hợp nhất là:",
    "options": [
      "Tăng bài tập để hình thành thói quen",
      "Cung cấp chiến lược mẫu và phản hồi thường xuyên",
      "Mô hình hóa, tự diễn giải và giảm dần hỗ trợ",
      "Giảm độ khó để tăng trải nghiệm thành công"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Mô hình hóa, tự diễn giải và giảm dần hỗ trợ.",
    "source": "1-50.docx",
    "id": 23,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 24,
    "question": "Một giáo viên Sinh học đưa cho học sinh quan sát một mẫu lá cây thật trong khoảng 15 giây. Sau đó yêu cầu học sinh mô tả đặc điểm của lá. Đa số học sinh chỉ nhớ màu sắc và hình dạng tổng quát, nhưng một học sinh có thể mô tả chính xác cả hệ gân lá, mép lá và cuống lá. Giải thích nào dưới đây phù hợp nhất?",
    "options": [
      "Học sinh đó có cảm giác phát triển hơn các học sinh khác",
      "Học sinh đó có tri giác tốt hơn vì quá trình chú ý giúp việc phản ánh sự vật đầy đủ và chính xác hơn",
      "Học sinh đó có trí nhớ dài hạn tốt nên nhìn thấy nhiều chi tiết hơn",
      "Học sinh đó có tư duy phát triển nên tri giác diễn ra nhanh hơn"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Học sinh đó có tri giác tốt hơn vì quá trình chú ý giúp việc phản ánh sự vật đầy đủ và chính xác hơn.",
    "source": "1-50.docx",
    "id": 24,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 25,
    "question": "Cảm xúc của học sinh THPT trở nên sâu sắc hơn vì:",
    "options": [
      "Gắn với bản sắc, mục tiêu tương lai và các mối quan hệ",
      "Học sinh nhận biết rõ hơn nguyên nhân cảm xúc",
      "Trải nghiệm xã hội ngày càng đa dạng và phức tạp",
      "Học sinh chú ý hơn đến cách biểu hiện cảm xúc"
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Gắn với bản sắc, mục tiêu tương lai và các mối quan hệ.",
    "source": "1-50.docx",
    "id": 25,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 26,
    "question": "Một nhóm sinh viên được yêu cầu giải quyết một vấn đề thực tiễn. Trong quá trình làm việc, họ: (1) quan sát hiện tượng; (2) thu thập thông tin; (3) phân tích dữ liệu; (4) hình thành giả thuyết; (5) kiểm chứng giả thuyết và (6) rút ra kết luận. Nếu xét theo trình tự các quá trình tâm lý, nhận định nào dưới đây chính xác nhất?",
    "options": [
      "Toàn bộ hoạt động chủ yếu là tri giác vì đều bắt đầu bằng quan sát",
      "Toàn bộ hoạt động chủ yếu là trí nhớ vì phải sử dụng kiến thức đã học",
      "Các quá trình nhận thức diễn ra đan xen nhưng tư duy giữ vai trò trung tâm trong việc giải quyết vấn đề",
      "Ý thức thay thế hoàn toàn các quá trình nhận thức trong hoạt động giải quyết vấn đề"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Các quá trình nhận thức diễn ra đan xen nhưng tư duy giữ vai trò trung tâm trong việc giải quyết vấn đề.",
    "source": "1-50.docx",
    "id": 26,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 27,
    "question": "Đối tượng nghiên cứu của tâm lý học là:",
    "options": [
      "Các sự vật, hiện tượng trong hiện thực khách quan",
      "Sự hình thành và phát triển của loài người",
      "Các hiện tượng tâm lý",
      "Các quy luật phát triển của tự nhiên"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Các hiện tượng tâm lý.",
    "source": "1-50.docx",
    "id": 27,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 28,
    "question": "Minh, học sinh lớp 10C, thất vọng sau khi nhận điểm thấp và nói: “Em không có năng lực học môn này.” Phản hồi nào phù hợp nhất?",
    "options": [
      "“Điểm thấp cho thấy em cần cố gắng nhiều hơn.”",
      "“Một bài kiểm tra chưa phản ánh đầy đủ năng lực của em.”",
      "“Chúng ta cùng xem cách học, điểm tiến bộ và phần cần điều chỉnh.”",
      "“Em nên tham khảo cách học của những bạn đạt kết quả tốt.”"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: “Chúng ta cùng xem cách học, điểm tiến bộ và phần cần điều chỉnh.”.",
    "source": "1-50.docx",
    "id": 28,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 29,
    "question": "Ở lứa tuổi THCS, quá trình nào giúp học sinh ngày càng có khả năng suy nghĩ và tự đánh giá về bản thân?",
    "options": [
      "Quá trình thích ứng cảm giác",
      "Quá trình phát triển tự ý thức",
      "Quá trình ghi nhớ máy móc",
      "Quá trình bắt chước người lớn"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Quá trình phát triển tự ý thức.",
    "source": "1-50.docx",
    "id": 29,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 30,
    "question": "Một nhiệm vụ thuộc vùng phát triển gần là nhiệm vụ:",
    "options": [
      "Học sinh đã có thể hoàn thành độc lập và ổn định",
      "Học sinh chưa thể hoàn thành dù được hỗ trợ phù hợp",
      "Vượt nhẹ khả năng hiện tại nhưng hoàn thành được khi có hỗ trợ",
      "Phù hợp với trình độ chung của phần lớn học sinh trong lớp"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Vượt nhẹ khả năng hiện tại nhưng hoàn thành được khi có hỗ trợ.",
    "source": "1-50.docx",
    "id": 30,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 31,
    "question": "Người học ngồi ở nhiều vị trí khác nhau trong lớp. Mặc dù hình ảnh chiếc bảng trên võng mạc thay đổi, họ vẫn nhìn thấy chiếc bảng có hình chữ nhật. Đây là biểu hiện của:",
    "options": [
      "Tính lựa chọn của tri giác",
      "Tính có ý nghĩa của tri giác",
      "Tính ổn định của tri giác",
      "Hiện tượng tổng giác"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Tính ổn định của tri giác.",
    "source": "1-50.docx",
    "id": 31,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 32,
    "question": "Vì sao lời nhận xét của giáo viên có thể ảnh hưởng mạnh đến học sinh THCS?",
    "options": [
      "Vì học sinh thường dựa vào phản hồi của giáo viên để điều chỉnh kết quả học tập và vị trí của mình trong lớp",
      "Vì lòng tự trọng và khả năng tự đánh giá của học sinh còn chưa ổn định, dễ chịu tác động từ đánh giá của người có uy tín",
      "Vì học sinh có xu hướng xem nhận xét của giáo viên là căn cứ quan trọng nhất để lựa chọn cách ứng xử với bạn bè",
      "Vì khả năng phân tích và phản biện của học sinh chưa đủ phát triển để xem xét lại các đánh giá từ người lớn"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Vì lòng tự trọng và khả năng tự đánh giá của học sinh còn chưa ổn định, dễ chịu tác động từ đánh giá của người có uy tín.",
    "source": "1-50.docx",
    "id": 32,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 33,
    "question": "Vì sao học sinh THPT vẫn có thể quyết định thiếu cân nhắc dù biết suy luận logic?",
    "options": [
      "Hiểu hậu quả nhưng chưa luôn kiểm soát được hành vi",
      "Cảm xúc và phần thưởng có thể lấn át khả năng kiểm soát",
      "Tư duy logic phát huy tốt hơn trong tình huống quen thuộc",
      "Ảnh hưởng bạn bè làm giảm chú ý đến mục tiêu dài hạn"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Cảm xúc và phần thưởng có thể lấn át khả năng kiểm soát.",
    "source": "1-50.docx",
    "id": 33,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 34,
    "question": "Hiện tượng học sinh THCS tin rằng mọi người luôn quan sát và đánh giá mình được gọi là:",
    "options": [
      "Huyền thoại cá nhân",
      "Khán giả tưởng tượng",
      "Bản sắc đóng băng",
      "Bản sắc trì hoãn"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Khán giả tưởng tượng.",
    "source": "1-50.docx",
    "id": 34,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 35,
    "question": "Theo trình tự cơ bản của quá trình lĩnh hội tri thức, giai đoạn ngay sau “hiểu và xử lý thông tin” là:",
    "options": [
      "Vận dụng tri thức",
      "Tiếp nhận thông tin",
      "Kiểm tra và điều chỉnh",
      "Ghi nhớ và củng cố"
    ],
    "answer": 3,
    "explanation": "Ý cần ghi nhớ: Ghi nhớ và củng cố.",
    "source": "1-50.docx",
    "id": 35,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 36,
    "question": "Những trẻ em được động vật nuôi từ nhỏ không hình thành được tâm lý người đầy đủ chủ yếu vì:",
    "options": [
      "Không có cấu tạo cơ thể giống người bình thường",
      "Không được tham gia vào các quan hệ xã hội, hoạt động và giao tiếp của con người",
      "Không có khả năng thích nghi với môi trường tự nhiên",
      "Không được tiếp xúc với các kích thích cảm giác"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Không được tham gia vào các quan hệ xã hội, hoạt động và giao tiếp của con người.",
    "source": "1-50.docx",
    "id": 36,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 37,
    "question": "Nhiều hành vi nguy cơ của học sinh THCS thường diễn ra khi có nhóm bạn cùng tham gia. Cách giải thích nào phù hợp nhất?",
    "options": [
      "Sự hiện diện của bạn bè có thể làm học sinh chú ý nhiều hơn đến việc được nhóm chấp nhận, từ đó dễ đưa ra quyết định mạo hiểm hơn",
      "Sự hiện diện của bạn bè làm tăng giá trị của phần thưởng xã hội, trong khi khả năng tự kiểm soát của học sinh vẫn đang phát triển, nên xu hướng chấp nhận rủi ro có thể tăng lên",
      "Học sinh THCS thường đưa ra quyết định dựa trên chuẩn mực của nhóm nhiều hơn so với đánh giá hậu quả của hành vi",
      "Khi tham gia cùng nhóm bạn, học sinh có xu hướng chia sẻ trách nhiệm nên cảm nhận về mức độ nguy hiểm của hành vi giảm xuống"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Sự hiện diện của bạn bè làm tăng giá trị của phần thưởng xã hội, trong khi khả năng tự kiểm soát của học sinh vẫn đang phát triển, nên xu hướng chấp nhận rủi ro có thể tăng lên.",
    "source": "1-50.docx",
    "id": 37,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 38,
    "question": "Trong học kỳ I, M, học sinh lớp 10A, thường xin nghỉ tiết Thể dục vì mặc cảm về vóc dáng và sợ bạn bè trêu chọc. Giáo viên nên:",
    "options": [
      "Động viên M tham gia cùng nhóm bạn có thái độ hỗ trợ",
      "Điều chỉnh tạm thời bài tập để M thích nghi dần",
      "Trao đổi riêng, ngăn trêu chọc và đặt mục tiêu phù hợp",
      "Cho M lựa chọn hình thức vận động ít áp lực hơn"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Trao đổi riêng, ngăn trêu chọc và đặt mục tiêu phù hợp.",
    "source": "1-50.docx",
    "id": 38,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 39,
    "question": "T., học sinh lớp 9A, chia sẻ: “Bố mẹ muốn em học ngành Y nên em sẽ theo. Em chưa từng nghĩ xem mình thích nghề gì hay phù hợp với nghề nào.” Trạng thái bản sắc của T. gần nhất là:",
    "options": [
      "Bản sắc trì hoãn vì em chưa đưa ra quyết định cuối cùng",
      "Bản sắc đóng băng vì đã có sự cam kết nhưng chưa trải qua quá trình khám phá bản thân",
      "Bản sắc đạt được vì em đã xác định được định hướng nghề nghiệp",
      "Nhầm lẫn bản sắc vì em chưa có mục tiêu nghề nghiệp rõ ràng"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Bản sắc đóng băng vì đã có sự cam kết nhưng chưa trải qua quá trình khám phá bản thân.",
    "source": "1-50.docx",
    "id": 39,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 40,
    "question": "Trong giờ Sinh học, học sinh chỉ liệt kê nguyên nhân gây ô nhiễm mà chưa phân tích được quan hệ nguyên nhân – hậu quả. Giáo viên nên:",
    "options": [
      "Giải thích thêm mối liên hệ giữa các yếu tố",
      "Yêu cầu học sinh bổ sung ví dụ minh họa",
      "Đặt câu hỏi gợi mở và tổ chức phân tích lại",
      "Cho học sinh hệ thống lại danh sách nguyên nhân"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Đặt câu hỏi gợi mở và tổ chức phân tích lại.",
    "source": "1-50.docx",
    "id": 40,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 41,
    "question": "Tư duy của con người khác với hình thức giải quyết vấn đề ở động vật chủ yếu vì tư duy của con người:",
    "options": [
      "Gắn với ngôn ngữ và sử dụng các công cụ, phương tiện xã hội",
      "Chỉ phản ánh những hình ảnh đã có trong kinh nghiệm",
      "Luôn diễn ra bằng hình ảnh trực quan",
      "Không phụ thuộc vào kinh nghiệm cá nhân"
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Gắn với ngôn ngữ và sử dụng các công cụ, phương tiện xã hội.",
    "source": "1-50.docx",
    "id": 41,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 42,
    "question": "Phúc, học sinh lớp 11D, xây dựng quan điểm sống chủ yếu theo ý kiến của thần tượng. Em bảo vệ quan điểm rất tích cực nhưng khó giải thích căn cứ và thường thay đổi khi xu hướng mạng thay đổi. Biểu hiện này cho thấy:",
    "options": [
      "Thế giới quan đã hình thành nhưng còn thiếu tính hệ thống",
      "Chính kiến cá nhân đã xuất hiện nhưng chưa được kiểm chứng đầy đủ",
      "Thế giới quan đang hình thành nhưng còn phụ thuộc ảnh hưởng bên ngoài",
      "Khả năng tư duy trừu tượng đã phát triển nhưng chưa ổn định"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Thế giới quan đang hình thành nhưng còn phụ thuộc ảnh hưởng bên ngoài.",
    "source": "1-50.docx",
    "id": 42,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 43,
    "question": "Giáo viên thiết kế dự án liên môn với ba lựa chọn sản phẩm nhưng không công bố tiêu chí, không chia mốc tiến độ và chỉ nhận xét sau khi nộp. Nhiều nhóm trì hoãn và sản phẩm lệch mục tiêu. Giải pháp nào đầy đủ nhất?",
    "options": [
      "Giảm số lựa chọn và quy định chung tiến độ",
      "Giữ lựa chọn, bổ sung tiêu chí, mốc tiến độ và phản hồi",
      "Chia nhóm theo năng lực và giao nhiệm vụ riêng",
      "Bổ sung bảng điểm chi tiết khi kết thúc dự án"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Giữ lựa chọn, bổ sung tiêu chí, mốc tiến độ và phản hồi.",
    "source": "1-50.docx",
    "id": 43,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 44,
    "question": "Giao tiếp là:",
    "options": [
      "Sự tiếp xúc tâm lý giữa người với người",
      "Quá trình con người trao đổi thông tin và cảm xúc",
      "Quá trình con người tri giác và tác động qua lại lẫn nhau",
      "Bao gồm cả A, B và C"
    ],
    "answer": 3,
    "explanation": "Ý cần ghi nhớ: Bao gồm cả A, B và C.",
    "source": "1-50.docx",
    "id": 44,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 45,
    "question": "Hoạt động chủ đạo ở tuổi thiếu niên là:",
    "options": [
      "Hoạt động vui chơi",
      "Hoạt động lao động",
      "Học và giao tiếp với bạn đồng trang lứa",
      "Hoạt động học tập"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Học và giao tiếp với bạn đồng trang lứa.",
    "source": "1-50.docx",
    "id": 45,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 46,
    "question": "Biểu hiện nào phản ánh đầy đủ nhất năng lực học tập tự chủ?",
    "options": [
      "Hoàn thành đúng hạn và chủ động tìm kiếm hỗ trợ",
      "Lập kế hoạch, chọn chiến lược và điều chỉnh cách học",
      "Ghi nhớ tốt và thực hiện đầy đủ yêu cầu học tập",
      "Tự chọn tài liệu và làm nhiệm vụ tương đối độc lập"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Lập kế hoạch, chọn chiến lược và điều chỉnh cách học.",
    "source": "1-50.docx",
    "id": 46,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 47,
    "question": "Trong tâm lý học, hoạt động là:",
    "options": [
      "Sự tiêu hao năng lượng thần kinh và cơ bắp của con người",
      "Phương thức con người phản ứng thụ động với môi trường",
      "Mối quan hệ tác động qua lại giữa con người với thế giới, tạo ra sản phẩm về phía thế giới và về phía con người",
      "Điều kiện sinh học bảo đảm sự tồn tại của cá nhân"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Mối quan hệ tác động qua lại giữa con người với thế giới, tạo ra sản phẩm về phía thế giới và về phía con người.",
    "source": "1-50.docx",
    "id": 47,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 48,
    "question": "Trong buổi sinh hoạt lớp 8C, khi giáo viên trao đổi về an toàn giao thông, H. nói: “Em biết chạy xe nhanh rất nguy hiểm, nhưng chắc tai nạn sẽ không xảy ra với em đâu.” Nhận định nào phù hợp nhất?",
    "options": [
      "H. đang đánh giá khả năng kiểm soát tình huống của bản thân cao hơn thực tế",
      "H. có biểu hiện của huyền thoại cá nhân, dẫn đến xu hướng đánh giá thấp nguy cơ đối với chính mình",
      "H. đang chịu ảnh hưởng mạnh từ áp lực của nhóm bạn nên xem nhẹ hậu quả của hành vi",
      "H. đang trong quá trình hình thành bản sắc cá nhân nên thường đưa ra những nhận định mang tính chủ quan"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: H. có biểu hiện của huyền thoại cá nhân, dẫn đến xu hướng đánh giá thấp nguy cơ đối với chính mình.",
    "source": "1-50.docx",
    "id": 48,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 49,
    "question": "Vì sao nghe hoặc đọc một nội dung chưa thể xem là đã lĩnh hội tri thức?",
    "options": [
      "Vì học sinh chưa được kiểm tra mức độ ghi nhớ",
      "Vì tiếp nhận chưa bảo đảm đã hiểu, ghi nhớ và vận dụng",
      "Vì tri thức cần được củng cố qua hoạt động thực hành",
      "Vì học sinh chưa chủ động tìm kiếm thêm tài liệu"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Vì tiếp nhận chưa bảo đảm đã hiểu, ghi nhớ và vận dụng.",
    "source": "1-50.docx",
    "id": 49,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 50,
    "question": "Nam, học sinh lớp 12B, lập kế hoạch ôn thi nhưng thường dùng điện thoại và học dồn sát ngày kiểm tra. Biện pháp phù hợp nhất là:",
    "options": [
      "Giới hạn thời gian dùng điện thoại trong giờ tự học",
      "Chia nhỏ nhiệm vụ, quản lý xao nhãng và theo dõi tiến độ",
      "Yêu cầu Nam ghi nhật ký học tập mỗi ngày",
      "Điều chỉnh khối lượng và kiểm tra kết quả từng tuần"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Chia nhỏ nhiệm vụ, quản lý xao nhãng và theo dõi tiến độ.",
    "source": "1-50.docx",
    "id": 50,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 101,
    "question": "Giáo viên cần chuyển từ kiểm soát sang đồng hành vì học sinh THPT:",
    "options": [
      "Muốn tự giải quyết vấn đề nhưng vẫn cần định hướng",
      "Đang phát triển tính tự chủ và vai trò người trưởng thành",
      "Đã có khả năng tự quyết trong phần lớn hoạt động",
      "Bắt đầu quan tâm rõ hơn đến tương lai nghề nghiệp"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Đang phát triển tính tự chủ và vai trò người trưởng thành.",
    "source": "101-150.docx",
    "id": 51,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 102,
    "question": "Trong giờ học, giáo viên đưa ra một bài toán vượt quá kiến thức hiện có của học sinh nhưng không cung cấp dữ kiện cần thiết và cũng không hướng dẫn học sinh xác định vấn đề. Phần lớn học sinh không suy nghĩ được cách giải. Nguyên nhân tâm lý phù hợp nhất là:",
    "options": [
      "Tình huống quá mới nên không thể làm xuất hiện tư duy",
      "Tình huống chưa bảo đảm mối liên hệ với kinh nghiệm và chưa giúp học sinh nhận thức rõ nhiệm vụ cần giải quyết",
      "Tư duy chỉ xuất hiện khi học sinh đã biết trước đáp án",
      "Học sinh không có khả năng tưởng tượng sáng tạo"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Tình huống chưa bảo đảm mối liên hệ với kinh nghiệm và chưa giúp học sinh nhận thức rõ nhiệm vụ cần giải quyết.",
    "source": "101-150.docx",
    "id": 52,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 103,
    "question": "Một học sinh đạt điểm thấp, tự xác định phần kiến thức yếu, thay đổi phương pháp ôn tập và theo dõi kết quả bài sau. Hành vi này thể hiện rõ nhất:",
    "options": [
      "Học tập qua phản hồi",
      "Tự điều chỉnh và siêu nhận thức",
      "Động cơ nâng cao thành tích",
      "Điều chỉnh bằng thử nghiệm"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Tự điều chỉnh và siêu nhận thức.",
    "source": "101-150.docx",
    "id": 53,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 104,
    "question": "Thuộc tính nào của sự vật không được phản ánh trong tri giác không gian?",
    "options": [
      "Vị trí tương đối của sự vật",
      "Sự biến đổi của sự vật trong không gian",
      "Hình dáng, độ lớn của sự vật",
      "Chiều sâu, độ xa của sự vật"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Sự biến đổi của sự vật trong không gian.",
    "source": "101-150.docx",
    "id": 54,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 105,
    "question": "Hiện tượng học sinh THCS cho rằng những trải nghiệm của mình là đặc biệt và không ai thực sự hiểu được mình được gọi là:",
    "options": [
      "Khán giả tưởng tượng",
      "Lòng tự trọng",
      "Huyền thoại cá nhân",
      "Cá thể hóa"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Huyền thoại cá nhân.",
    "source": "101-150.docx",
    "id": 55,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 107,
    "question": "Theo Bandura, tự hiệu quả được hiểu là:",
    "options": [
      "Khả năng duy trì nỗ lực trong nhiệm vụ khó",
      "Niềm tin vào khả năng hoàn thành một nhiệm vụ",
      "Khả năng lựa chọn chiến lược giải quyết vấn đề",
      "Động lực xuất phát từ hứng thú đối với việc học"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Niềm tin vào khả năng hoàn thành một nhiệm vụ.",
    "source": "101-150.docx",
    "id": 57,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 108,
    "question": "Điều nào không đúng với tưởng tượng?",
    "options": [
      "Mang tính trực quan rõ nét",
      "Là loại tư duy chủ yếu trên bình diện hình ảnh",
      "Liên hệ chặt chẽ với nhận thức cảm tính",
      "Mang bản chất xã hội"
    ],
    "answer": 2,
    "explanation": "Tài liệu đánh dấu C, nhưng tưởng tượng thực sự liên hệ với nhận thức cảm tính; B hợp lý hơn vì tưởng tượng không đồng nhất với tư duy. Cần xác nhận với giảng viên.",
    "source": "101-150.docx",
    "id": 58,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung",
    "flag": true
  },
  {
    "number": 109,
    "question": "L, học sinh lớp 11A, thường đánh giá giá trị bản thân qua lượt thích trên mạng xã hội và gần đây em chểnh mảng việc học, thường dùng điện thoại trong giờ học. Giáo viên nên:",
    "options": [
      "Khuyến khích Lan chia sẻ nội dung tích cực hơn trên mạng",
      "Giúp Lan nhận diện điểm mạnh và tách giá trị bản thân khỏi tương tác trực tuyến",
      "Tạo cơ hội để Lan nhận nhiều phản hồi tích cực từ bạn bè",
      "Hướng Lan giảm thời gian sử dụng mạng xã hội trong một thời gian"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Giúp Lan nhận diện điểm mạnh và tách giá trị bản thân khỏi tương tác trực tuyến.",
    "source": "101-150.docx",
    "id": 59,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 110,
    "question": "Một sinh viên đang thuyết trình. Khi nhận thấy người nghe bắt đầu mất tập trung, sinh viên chủ động thay đổi giọng nói, bỏ bớt nội dung, đặt câu hỏi cho lớp và điều chỉnh tốc độ trình bày. Trong tình huống này, hoạt động của ý thức được thể hiện đầy đủ nhất ở đặc điểm nào?",
    "options": [
      "Ý thức phản ánh hiện thực khách quan",
      "Ý thức giúp con người nhận thức bản thân",
      "Ý thức định hướng, điều khiển và điều chỉnh hoạt động nhằm đạt mục đích đã xác định",
      "Ý thức chỉ phản ánh kết quả của hoạt động"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Ý thức định hướng, điều khiển và điều chỉnh hoạt động nhằm đạt mục đích đã xác định.",
    "source": "101-150.docx",
    "id": 60,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 111,
    "question": "Trong bài học về lòng dũng cảm, giáo viên cho học sinh hiểu khái niệm, phân tích nhân vật, lựa chọn cách ứng xử và phản tư về hành động đã thực hiện. Nội tâm hóa giá trị thể hiện rõ nhất ở:",
    "options": [
      "Việc hiểu và giải thích khái niệm",
      "Việc phân tích hành vi của nhân vật",
      "Việc lựa chọn cách ứng xử phù hợp",
      "Quá trình từ hiểu đến thực hành và phản tư"
    ],
    "answer": 3,
    "explanation": "Ý cần ghi nhớ: Quá trình từ hiểu đến thực hành và phản tư.",
    "source": "101-150.docx",
    "id": 61,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 112,
    "question": "Yếu tố nào góp phần làm tăng khả năng học sinh THCS thực hiện hành vi nguy cơ khi có bạn bè hiện diện?",
    "options": [
      "Nhu cầu duy trì hình ảnh tích cực trước nhóm khiến học sinh cân nhắc kỹ hơn hậu quả của hành vi",
      "Sự hiện diện của bạn bè làm tăng sức hấp dẫn của phần thưởng xã hội và cảm giác được nhóm công nhận",
      "Hoạt động của vỏ não trước trán được tăng cường, giúp học sinh đưa ra quyết định nhanh hơn",
      "Khả năng tự kiểm soát của học sinh tăng lên khi trách nhiệm được chia sẻ giữa các thành viên trong nhóm"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Sự hiện diện của bạn bè làm tăng sức hấp dẫn của phần thưởng xã hội và cảm giác được nhóm công nhận.",
    "source": "101-150.docx",
    "id": 62,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 113,
    "question": "Giai đoạn nào tập trung vào phân tích, so sánh, tổng hợp và khái quát hóa thông tin?",
    "options": [
      "Tiếp nhận thông tin",
      "Hiểu và xử lý thông tin",
      "Ghi nhớ và củng cố",
      "Kiểm tra và điều chỉnh"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Hiểu và xử lý thông tin.",
    "source": "101-150.docx",
    "id": 63,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 114,
    "question": "Một học sinh thường xuyên từ chối phát biểu vì sợ các bạn cười khi trả lời sai. Hiện tượng này gần nhất với:",
    "options": [
      "Bản sắc đóng băng",
      "Khán giả tưởng tượng",
      "Tự hiệu quả cao",
      "Cá thể hóa"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Khán giả tưởng tượng.",
    "source": "101-150.docx",
    "id": 64,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 115,
    "question": "Giáo viên muốn nuôi dưỡng động cơ nội tại nhưng chỉ dùng điểm thưởng cho mọi hành vi học tập. Cách điều chỉnh phù hợp nhất là:",
    "options": [
      "Kết hợp điểm thưởng với phản hồi thường xuyên",
      "Giảm dần phần thưởng khi học sinh tiến bộ",
      "Làm rõ ý nghĩa, tăng lựa chọn và ghi nhận tiến bộ",
      "Chuyển từ thưởng cá nhân sang thưởng nhóm"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Làm rõ ý nghĩa, tăng lựa chọn và ghi nhận tiến bộ.",
    "source": "101-150.docx",
    "id": 65,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 116,
    "question": "Học sinh THPT thường thuộc độ tuổi nào?",
    "options": [
      "Từ 11 đến 15 tuổi",
      "Từ 14 đến 16 tuổi",
      "Từ 15 đến 18 tuổi",
      "Từ 16 đến 18 tuổi"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Từ 15 đến 18 tuổi.",
    "source": "101-150.docx",
    "id": 66,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 117,
    "question": "Điểm khác biệt cơ bản giữa hành động học tập và thao tác học tập là:",
    "options": [
      "Hành động gắn với mục đích, thao tác phụ thuộc điều kiện",
      "Hành động mang tính nhận thức, thao tác mang tính thực hành",
      "Hành động do học sinh lựa chọn, thao tác do giáo viên hướng dẫn",
      "Hành động tương đối ổn định, thao tác thay đổi theo nhiệm vụ"
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Hành động gắn với mục đích, thao tác phụ thuộc điều kiện.",
    "source": "101-150.docx",
    "id": 67,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 118,
    "question": "Học tập tự chủ không đồng nghĩa với việc:",
    "options": [
      "Tự đặt mục tiêu nhưng vẫn điều chỉnh khi cần",
      "Tự đánh giá và chủ động tìm kiếm phản hồi",
      "Không cần bất kỳ hướng dẫn hay hỗ trợ nào",
      "Tự lựa chọn và thay đổi chiến lược học tập"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Không cần bất kỳ hướng dẫn hay hỗ trợ nào.",
    "source": "101-150.docx",
    "id": 68,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 119,
    "question": "Hai học sinh đều đạt kết quả thấp. An phân tích lỗi, thay đổi chiến lược và hỏi giáo viên; Bình tiếp tục học thuộc nhiều hơn vì cho rằng mình chưa dành đủ thời gian. Nhận định nào chính xác nhất?",
    "options": [
      "Cả hai đều có tự điều chỉnh nhưng lựa chọn chiến lược khác nhau",
      "An thể hiện siêu nhận thức và tự điều chỉnh tốt hơn Bình",
      "Bình thể hiện sự kiên trì cao hơn nên có khả năng tiến bộ hơn",
      "Chưa thể so sánh vì cả hai đều chưa cải thiện kết quả"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: An thể hiện siêu nhận thức và tự điều chỉnh tốt hơn Bình.",
    "source": "101-150.docx",
    "id": 69,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 120,
    "question": "Nhà trường triển khai chương trình giáo dục tính trung thực thông qua việc giảng giải quy tắc, yêu cầu học sinh cam kết và tăng cường giám sát. Tuy nhiên, trong thực tế, một số giáo viên vẫn bỏ qua hành vi sao chép bài, còn trong nhóm bạn, việc “lách luật” đôi khi lại được xem là khôn ngoan. Vì sao chương trình này khó hình thành phẩm chất trung thực một cách bền vững ở học sinh?",
    "options": [
      "Nội dung giáo dục về tính trung thực chưa được trình bày đủ cụ thể.",
      "Hoạt động kiểm tra và giám sát chưa được thực hiện thường xuyên.",
      "Thông điệp chính thức của nhà trường không thống nhất với cách ứng xử thực tế của giáo viên và bạn bè.",
      "Học sinh chưa được thực hành tính trung thực trong nhiều tình huống khác nhau."
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Thông điệp chính thức của nhà trường không thống nhất với cách ứng xử thực tế của giáo viên và bạn bè..",
    "source": "101-150.docx",
    "id": 70,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 121,
    "question": "Trong một buổi trò chuyện tâm sự, Nam nhận thấy bạn thân của mình đang buồn chán và mất động lực học tập vì điểm số kém. Nam đã chủ động chia sẻ những câu chuyện vui, động viên và khơi gợi lại niềm đam mê học tập cho bạn. Kết quả là bạn của Nam đã lấy lại được tinh thần. Tình huống trên thể hiện rõ tính chất nào của giao tiếp?",
    "options": [
      "Giao tiếp chỉ đóng vai trò trao đổi dữ liệu khô khan giữa hai người.",
      "Giao tiếp không chỉ bộc lộ cảm xúc mà còn tạo ra ấn tượng, cảm xúc mới và hình thành tình cảm giữa các chủ thể.",
      "Giao tiếp chỉ là công cụ để điều chỉnh hành vi của người khác theo ý muốn chủ quan.",
      "Giao tiếp là hoạt động thuần túy diễn ra giữa con người với thế giới đồ vật."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Giao tiếp không chỉ bộc lộ cảm xúc mà còn tạo ra ấn tượng, cảm xúc mới và hình thành tình cảm giữa các chủ thể..",
    "source": "101-150.docx",
    "id": 71,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 122,
    "question": "Một nhân viên mới bước vào môi trường công sở thường quan sát cách ứng xử, thái độ và thói quen làm việc của các đồng nghiệp lâu năm. Qua những cuộc giao tiếp hằng ngày, người nhân viên này dần tự điều chỉnh lại tác phong, lời ăn tiếng nói của mình cho phù hợp với văn hóa công ty. Quá trình này thể hiện sự kết hợp của những chức năng giao tiếp nào?",
    "options": [
      "Chức năng nhận thức, đánh giá lẫn nhau và chức năng tự điều chỉnh hành vi.",
      "Chức năng thông tin và chức năng phối hợp hành động.",
      "Chức năng cảm xúc và chức năng tạo lập quan hệ với thế giới đồ vật.",
      "Chức năng phối hợp hành động và chức năng truyền đạt tri thức."
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Chức năng nhận thức, đánh giá lẫn nhau và chức năng tự điều chỉnh hành vi..",
    "source": "101-150.docx",
    "id": 72,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 123,
    "question": "Khi đứng trước một quyết định quan trọng chọn ngành nghề cho tương lai, Nam không chọn theo cảm tính hay sự xui giục ngẫu nhiên, mà cậu đã tự đặt câu hỏi soi chiếu lại năng lực, sở thích, đồng thời phân tích kỹ xu hướng thị trường lao động để lập ra một kế hoạch học tập chi tiết trong 4 năm tới. Hành động này thể hiện rõ nhất đặc điểm nào của ý thức?",
    "options": [
      "Ý thức chỉ là sự phản ánh thụ động các tác động của thế giới khách quan vào não người.",
      "Ý thức thể hiện năng lực nhận thức cao nhất (nhận thức bản chất, khái quát và dự kiến trước kết quả hành vi mang tính chủ định).",
      "Ý thức chỉ dừng lại ở tầng bậc thấp của nhận thức cảm tính nhờ các giác quan.",
      "Ý thức hoàn toàn tách rời khỏi các hình ảnh tâm lý do tri giác và trí nhớ mang lại."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Ý thức thể hiện năng lực nhận thức cao nhất (nhận thức bản chất, khái quát và dự kiến trước kết quả hành vi mang tính chủ định)..",
    "source": "101-150.docx",
    "id": 73,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 124,
    "question": "Trong một buổi thảo luận nhóm, khi nghe bạn khác đưa ra một ý kiến trái chiều, Minh không tỏ thái độ bực bội hay bác bỏ ngay, mà bình tĩnh lắng nghe, tự nhìn nhận lại quan điểm của mình và điều chỉnh cách lập luận cho thuyết phục hơn. Khả năng tự kiểm soát và hoàn thiện bản thân trong tình huống này phản ánh rõ nét thuộc tính nào của ý thức?",
    "options": [
      "Năng lực phản ánh đơn thuần từng kích thích riêng lẻ của ngoại giới.",
      "Khả năng tự ý thức (tự nhận thức về mình, tự xác định thái độ đối với bản thân và tự điều chỉnh, hoàn thiện bản thân).",
      "Mặt nhận thức cảm tính thuần túy trong cấu trúc tâm lý.",
      "Bản năng tự vệ và sinh dục mang tính di truyền sinh học."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Khả năng tự ý thức (tự nhận thức về mình, tự xác định thái độ đối với bản thân và tự điều chỉnh, hoàn thiện bản thân)..",
    "source": "101-150.docx",
    "id": 74,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 125,
    "question": "Một nhà thiết kế thời trang khi quan sát cảnh quan thiên nhiên mùa thu không chỉ dừng lại ở việc nhận biết màu sắc lá vàng (nhận thức), mà còn nuôi dưỡng cảm xúc yêu mến, trân trọng, từ đó chủ động phác thảo nên một bộ sưu tập thời trang mang tính ứng dụng cao để làm đẹp cho cuộc sống. Quá trình này thể hiện sự phối hợp của các thành phần nào trong cấu trúc của ý thức?",
    "options": [
      "Chỉ có mặt nhận thức cảm tính và nhận thức lý tính.",
      "Sự thống nhất hữu cơ giữa mặt nhận thức, mặt thái độ và mặt năng động của ý thức.",
      "Sự chiếm ưu thế tuyệt đối của hành vi kỹ xảo và bản năng nguyên thủy.",
      "Khả năng tự ý thức tách rời hoàn toàn với thế giới khách quan bên ngoài."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Sự thống nhất hữu cơ giữa mặt nhận thức, mặt thái độ và mặt năng động của ý thức..",
    "source": "101-150.docx",
    "id": 75,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 126,
    "question": "Khi được ví ý thức giống như \"cặp mắt thứ hai\" soi vào kết quả do \"cặp mắt thứ nhất\" (cảm giác, tri giác, tư duy...) mang lại, nếu một học sinh vừa giải xong một bài toán khó, em ấy tự dừng lại để kiểm tra xem các bước lập luận của mình đã thực sự logic chưa và có cách giải nào ngắn gọn hơn không. Hành động \"tự kiểm tra\" đó minh họa cho ý nghĩa nào sau đây?",
    "options": [
      "Ý thức là tri thức về tri thức (sự phản ánh của phản ánh, nhận thức lại những hình ảnh tâm lý đã có).",
      "Ý thức là hiện tượng vô sinh tồn tại độc lập không phụ thuộc vào hoạt động thực tiễn.",
      "Ý thức chỉ là quá trình phản ánh thụ động các kích thích vật lý từ bên ngoài.",
      "Ý thức triệt tiêu hoàn toàn vai trò của trí nhớ và cảm xúc cá nhân."
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Ý thức là tri thức về tri thức (sự phản ánh của phản ánh, nhận thức lại những hình ảnh tâm lý đã có)..",
    "source": "101-150.docx",
    "id": 76,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 127,
    "question": "Một tập thể nhân viên công ty không chỉ nắm rõ các quy định, mục tiêu kinh doanh do ban giám đốc đề ra (hiểu biết), mà họ còn cảm thấy tự hào về văn hóa doanh nghiệp, từ đó đoàn kết, chủ động sáng kiến cải tiến quy trình làm việc để nâng cao năng suất. Tình huống này phản ánh đặc điểm nào về mặt xã hội và cấu trúc của ý thức?",
    "options": [
      "Ý thức chỉ mang tính cá nhân, không chịu sự chi phối của các quan hệ xã hội.",
      "Ý thức của tập thể là sự kết hợp rời rạc giữa các phản xạ không điều kiện bẩm sinh.",
      "Ý thức bao gồm cả sự thấu hiểu (mặt nhận thức), sự rung cảm, đánh giá (mặt thái độ) và sức mạnh hành động cải tạo thực tiễn (mặt năng động).",
      "Ý thức chỉ tồn tại ở nghĩa rộng (như tinh thần kỷ luật tổ chức) mà không có cấu trúc tâm lý bên trong."
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Ý thức bao gồm cả sự thấu hiểu (mặt nhận thức), sự rung cảm, đánh giá (mặt thái độ) và sức mạnh hành động cải tạo thực tiễn (mặt năng động)..",
    "source": "101-150.docx",
    "id": 77,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 128,
    "question": "Để thu hút chú ý không chủ định của học sinh khi bắt đầu bài giảng, giáo viên nên áp dụng biện pháp sư phạm nào sau đây?",
    "options": [
      "Yêu cầu học sinh chép phạt nếu không tập trung nghe giảng.",
      "Sử dụng đồ dùng dạy học trực quan mới lạ, hình ảnh sinh động hoặc thay đổi ngữ điệu nói.",
      "Yêu cầu học sinh gạt bỏ hoàn toàn mọi sở thích cá nhân trước khi vào lớp.",
      "Ép học sinh phải ngồi im thin thít và không được phép cử động trong suốt giờ học."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Sử dụng đồ dùng dạy học trực quan mới lạ, hình ảnh sinh động hoặc thay đổi ngữ điệu nói..",
    "source": "101-150.docx",
    "id": 78,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 129,
    "question": "Một học sinh khi mới bắt đầu giải bài tập Toán khó cảm thấy rất căng thẳng và phải cố gắng rất nhiều mới không bị phân tán bởi tiếng ồn xung quanh. Trạng thái chú ý của học sinh này lúc bắt đầu giải bài tập thuộc loại nào?",
    "options": [
      "Chú ý không chủ định.",
      "Chú ý có chủ định.",
      "Chú ý sau chủ định.",
      "Vờ chú ý."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Chú ý có chủ định..",
    "source": "101-150.docx",
    "id": 79,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 130,
    "question": "Trong giờ học, một học sinh ngồi khoanh tay, mắt nhìn thẳng lên bảng rất nghiêm túc nhưng khi giáo viên bất ngờ gọi tên đặt câu hỏi thì em hoàn toàn không biết giáo viên vừa giảng nội dung gì. Tình huống này là biểu hiện của hiện tượng tâm lí nào?",
    "options": [
      "Chú ý sau chủ định phát triển cao.",
      "Hiện tượng vờ chú ý",
      "Chú ý có chủ định bền vững.",
      "Phản xạ định hướng bị mất đi."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Hiện tượng vờ chú ý.",
    "source": "101-150.docx",
    "id": 80,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 131,
    "question": "Ban đầu, Nam phải rất cố gắng và tự ép bản thân mới đọc được những trang đầu tiên của một cuốn sách triết học. Tuy nhiên, sau khi hiểu được các lý thuyết thú vị, Nam trở nên say mê, đọc liền một mạch mà không hề cảm thấy mệt mỏi hay phải gượng ép. Sự biến đổi chú ý của Nam diễn ra theo con đường nào?",
    "options": [
      "Từ chú ý không chủ định chuyển thành chú ý có chủ định.",
      "Từ chú ý có chủ định chuyển thành chú ý sau chủ định.",
      "Từ chú ý sau chủ định chuyển thành chú ý không chủ định.",
      "Từ chú ý có chủ định chuyển thành vờ chú ý."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Từ chú ý có chủ định chuyển thành chú ý sau chủ định..",
    "source": "101-150.docx",
    "id": 81,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 132,
    "question": "Để duy trì hiệu quả học tập và tránh cho học sinh rơi vào trạng thái mệt mỏi, căng thẳng thần kinh kéo dài do chú ý có chủ định gây ra, giáo viên nên thực hiện giải pháp nào dưới đây?",
    "options": [
      "Duy trì bài giảng liên tục trong nhiều giờ mà không cho học sinh nghỉ ngơi.",
      "Chỉ sử dụng hình thức giảng lý thuyết thuần túy, hạn chế tối đa hoạt động thực hành.",
      "Kích thích hứng thú, niềm say mê nội dung bài học để chuyển hóa chú ý có chủ định thành chú ý sau chủ định.",
      "Cho học sinh tự do tuyệt đối và không cần đặt ra mục đích bài học."
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Kích thích hứng thú, niềm say mê nội dung bài học để chuyển hóa chú ý có chủ định thành chú ý sau chủ định..",
    "source": "101-150.docx",
    "id": 82,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 133,
    "question": "Trong giờ thực hành lái xe ô tô, anh Nam vừa phải quan sát đường phía trước (hoạt động chính), vừa thỉnh thoảng liếc nhìn gương chiếu hậu và điều khiển chân ga/phanh. Tuy nhiên, anh chỉ làm được điều này hiệu quả sau khi thao tác nhấn ga và phanh đã trở nên nhuần nhuyễn. Hiện tượng trên phản ánh thuộc tính nào của chú ý và điều kiện nào giúp anh Nam thực hiện tốt thuộc tính đó?",
    "options": [
      "Sức tập trung chú ý; nhờ thu hẹp phạm vi chú ý vào con đường.",
      "Sự di chuyển chú ý; nhờ chuyển chú ý liên tục và chủ định giữa các thiết bị.",
      "Sự phân phối chú ý; nhờ đã biến thao tác chân ga/phanh thành kỹ năng quen thuộc.",
      "Tính bền vững của chú ý; nhờ duy trì chú ý trong thời gian dài lái xe."
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Sự phân phối chú ý; nhờ đã biến thao tác chân ga/phanh thành kỹ năng quen thuộc..",
    "source": "101-150.docx",
    "id": 83,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 134,
    "question": "Bác sĩ Hùng đang chăm chú phân tích kết quả chụp MRI của bệnh nhân thì nhận được chuông báo có ca cấp cứu khẩn cấp. Ông lập tức rời phòng làm việc, di chuyển nhanh sang phòng mổ và tập trung tối đa cường độ để thực hiện phẫu thuật. Việc chuyển hướng chú ý của bác sĩ Hùng không bị coi là sự phân tán chú ý (sao lãng) vì:",
    "options": [
      "Ông đã chia đều chú ý cho cả việc đọc kết quả MRI và việc phẫu thuật.",
      "Sự di chuyển chú ý diễn ra một cách có ý thức, đúng yêu cầu hoạt động và đạt cường độ tập trung cao tại đối tượng mới.",
      "Tính bền vững của chú ý bị phá vỡ hoàn toàn do điều kiện khách quan tác động.",
      "Sức tập trung chú ý của ông bị giảm sút khi phải thay đổi môi trường làm việc."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Sự di chuyển chú ý diễn ra một cách có ý thức, đúng yêu cầu hoạt động và đạt cường độ tập trung cao tại đối tượng mới..",
    "source": "101-150.docx",
    "id": 84,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 135,
    "question": "Để giúp học sinh duy trì tính bền vững của chú ý trong suốt tiết học kéo dài 45 phút mà không bị mệt mỏi hay lơ đễnh, giáo viên nên áp dụng biện pháp nào sau đây dựa trên bản chất của thuộc tính này?",
    "options": [
      "Giữ nguyên một hình thức giảng dạy duy nhất từ đầu đến cuối để tránh làm học sinh xao nhãng.",
      "Yêu cầu học sinh chia đều chú ý cho tất cả các chi tiết phụ trong bài học.",
      "Cố gắng loại bỏ hoàn toàn sự di chuyển chú ý của học sinh trong giờ học.",
      "Thay đổi linh hoạt các hình thức hoạt động (nghe, ghi chép, thảo luận) kết hợp với các kích thích phù hợp với đặc điểm lứa tuổi."
    ],
    "answer": 3,
    "explanation": "Ý cần ghi nhớ: Thay đổi linh hoạt các hình thức hoạt động (nghe, ghi chép, thảo luận) kết hợp với các kích thích phù hợp với đặc điểm lứa tuổi..",
    "source": "101-150.docx",
    "id": 85,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 136,
    "question": "Nửa đêm tỉnh giấc trong phòng tối hoàn toàn, Minh sờ thấy một vật mềm, nhão nhớt trên bàn nhưng không biết đó là vật gì. Hiện tượng tâm lý này của Minh thể hiện đúng nhất bản chất nào của cảm giác?",
    "options": [
      "Cảm giác phản ánh trọn vẹn sự vật dựa trên sự kết hợp thông tin của nhiều giác quan.",
      "Cảm giác phản ánh riêng lẻ từng thuộc tính bề ngoài của sự vật đang trực tiếp tác động vào giác quan.",
      "Cảm giác phản ánh gián tiếp các thuộc tính của sự vật thông qua tư duy trừu tượng.",
      "Cảm giác đã giúp Minh nhận biết chính xác tên gọi và công dụng của vật thể đó."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Cảm giác phản ánh riêng lẻ từng thuộc tính bề ngoài của sự vật đang trực tiếp tác động vào giác quan..",
    "source": "101-150.docx",
    "id": 86,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 137,
    "question": "Một người thợ kim hoàn đang dùng kính phóng đại quan sát chi tiết một viên kim cương. Khi anh đặt viên kim cương xuống và nhắm mắt lại, cảm giác về hình dáng chi tiết của viên kim cương ngay lập tức dừng lại. Hiện tượng này phản ánh đặc điểm nào của cảm giác?",
    "options": [
      "Cảm giác nảy sinh khi có kích thích trực tiếp tác động và ngừng tắt khi kích thích ngừng tác động.",
      "Cảm giác kéo dài vĩnh viễn trong trí nhớ ngay cả khi đối tượng không còn hiện diện.",
      "Cảm giác phản ánh mối liên hệ bản chất bên trong giữa người thợ và viên kim cương.",
      "Cảm giác của người thợ bị chi phối hoàn toàn bởi hệ thống tín hiệu thứ hai."
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Cảm giác nảy sinh khi có kích thích trực tiếp tác động và ngừng tắt khi kích thích ngừng tác động..",
    "source": "101-150.docx",
    "id": 87,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 138,
    "question": "Các chuyên gia nếm thử rượu vang (Sommelier) chuyên nghiệp có khả năng phân biệt hàng trăm hương vị rượu tinh vi mà người bình thường không thể nhận ra. Sự phát triển vượt trội này trong cảm giác của họ là nhờ vào yếu tố nào?",
    "options": [
      "Hoàn toàn do yếu tố di truyền bẩm sinh từ khi mới sinh ra.",
      "Sự rèn luyện, hoạt động chuyên môn – phương thức đặc thù xã hội giúp hình thành và phát triển cảm giác.",
      "Cơ quan vị giác của họ phản ánh trọn vẹn bản chất hóa học của rượu mà không cần qua vỏ não.",
      "Do cảm giác của họ không chịu sự chi phối của bất kỳ hiện tượng tâm lý cấp cao nào."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Sự rèn luyện, hoạt động chuyên môn – phương thức đặc thù xã hội giúp hình thành và phát triển cảm giác..",
    "source": "101-150.docx",
    "id": 88,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 139,
    "question": "Một người bị khiếm thị từ nhỏ vẫn có thể đọc sách chữ nổi Braille nhanh chóng và nhận ra người thân bằng cách chạm vào khuôn mặt. Tình huống này minh họa rõ nhất cho vai trò nào của cảm giác?",
    "options": [
      "Cảm giác là kênh duy nhất giúp vỏ não duy trì trạng thái ức chế hoàn toàn.",
      "Cảm giác là con đường nhận thức hiện thực khách quan đặc biệt quan trọng giúp người khuyết tật đền bù chức năng.",
      "Xúc giác có thể thay thế hoàn toàn tư duy và ngôn ngữ ở người khiếm thị.",
      "Cảm giác giúp người khiếm thị phản ánh bản chất bên trong của con người."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Cảm giác là con đường nhận thức hiện thực khách quan đặc biệt quan trọng giúp người khuyết tật đền bù chức năng..",
    "source": "101-150.docx",
    "id": 89,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 140,
    "question": "Khi thiết kế bài giảng, giáo viên kết hợp chiếu video hình ảnh minh họa sinh động (thị giác) cùng với lời giảng giải lôi cuốn (thính giác) thay vì chỉ đọc cho học sinh chép. Việc làm của giáo viên dựa trên căn cứ khoa học nào về vai trò của cảm giác?",
    "options": [
      "Thính giác là kênh thu nhận thông tin chiếm tỷ lệ cao nhất (83%).",
      "Thị giác (83%) và thính giác (11%) là hai kênh thu nhận thông tin phong phú nhất từ thế giới bên ngoài.",
      "Xúc giác và vị giác chiếm đa số tỷ lệ thu nhận thông tin trong môi trường học đường.",
      "Việc kết hợp này giúp thay thế hoàn toàn quá trình tư duy của học sinh."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Thị giác (83%) và thính giác (11%) là hai kênh thu nhận thông tin phong phú nhất từ thế giới bên ngoài..",
    "source": "101-150.docx",
    "id": 90,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 141,
    "question": "Một giảng viên đại học hướng dẫn sinh viên phương pháp đọc tài liệu khoa học: Khi đọc một thuật ngữ chuyên ngành mới, đừng dừng lại ở việc đọc từng từ riêng lẻ, hãy liên hệ nó với bộ khung khái niệm đã học, tra cứu từ điển và đặt nó vào ngữ cảnh của bài giảng để gán bản chất cho nó. Lời khuyên này đã nâng tầm quy luật tri giác nào thành phương pháp tư duy học tập?",
    "options": [
      "Quy luật tính lựa chọn ngẫu nhiên.",
      "Quy luật tính có ý nghĩa của tri giác",
      "Quy luật thích ứng cảm giác.",
      "Quy luật phản ánh trực tiếp thuộc tính bề ngoài."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Quy luật tính có ý nghĩa của tri giác.",
    "source": "101-150.docx",
    "id": 91,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 142,
    "question": "Một ban biên soạn sách giáo khoa địa lý thiết kế bản đồ địa hình. Nếu sử dụng các màu sắc quá sặc sỡ và nhiều họa tiết nền cầu kỳ, học sinh rất khó nhận ra các đường ranh giới tỉnh thành và hệ thống sông chính. Để tối ưu hóa tri giác của học sinh, ban biên soạn đã làm chìm các đường nét phụ (dùng màu xám nhạt) và làm nổi bật ranh giới bằng màu đỏ đậm. Việc thiết kế này giải quyết bài toán quy luật tri giác nào?",
    "options": [
      "Triệt tiêu hoàn toàn tính có ý nghĩa của tri giác đối với bản đồ.",
      "Vận dụng quy luật tính lựa chọn của tri giác",
      "Làm thay đổi tính ổn định của tri giác học sinh đối với các vùng địa lý.",
      "Dựa vào quy luật thích ứng cảm giác để triệt tiêu thị giác của học sinh."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Vận dụng quy luật tính lựa chọn của tri giác.",
    "source": "101-150.docx",
    "id": 92,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 143,
    "question": "Trong giờ thảo luận nhóm, lớp học trở nên rất ồn ào. Thay vì quát to (càng làm tăng tiếng ồn), thầy Nam chọn cách gõ nhẹ thước lên bàn tạo ra nhịp điệu rành rọt hoặc giơ tay ra hiệu yên lặng và mỉm cười nhìn cả lớp. Cách xử lý của thầy Nam vận dụng quy luật tác động lẫn nhau của cảm giác như thế nào?",
    "options": [
      "Âm thanh gõ thước nhẹ hoặc tín hiệu thị giác dịu dàng (kích thích nhẹ) giúp giảm trạng thái hưng phấn quá mức, hỗ trợ tăng độ nhạy cảm tiếp nhận chỉ lệnh của thính giác/thị giác học sinh mà không gây căng thẳng.",
      "Việc quát to sẽ làm tăng ngưỡng cảm giác phía dưới của học sinh giúp lớp học tự trật tự.",
      "Kích thích thị giác nhẹ làm triệt tiêu hoàn toàn hoạt động của thính giác ở học sinh.",
      "Hành động của thầy Nam khiến cảm giác của học sinh rơi vào vùng không cảm giác được."
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Âm thanh gõ thước nhẹ hoặc tín hiệu thị giác dịu dàng (kích thích nhẹ) giúp giảm trạng thái hưng phấn quá mức, hỗ trợ tăng độ nhạy cảm tiếp nhận chỉ lệnh của thính giác/thị giác học sinh mà không gây căng thẳng..",
    "source": "101-150.docx",
    "id": 93,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 144,
    "question": "Cô Lan có thói quen giảng bài với tông giọng rất cao, đều đều và nói liên tục suốt 45 phút tiết học. Mặc dù cô giảng rất nhiệt tình, nhưng đến giữa tiết học, nhiều học sinh bắt đầu có biểu hiện buồn ngủ, lơ đễnh hoặc quay sang nói chuyện riêng. Dưới góc độ quy luật thích ứng của cảm giác, hiện tượng này được giải thích như thế nào và cô Lan nên thay đổi ra sao?",
    "options": [
      "Do thính giác học sinh thích ứng với kích thích âm thanh kéo dài không đổi cường độ khiến độ nhạy cảm giảm xuống; cô Lan cần chủ động thay đổi nhịp điệu, ngữ điệu (trầm/bổng/nhấn giọng) và dùng các khoảng lặng sư phạm.",
      "Do cường độ giọng nói của cô Lan chưa đạt ngưỡng cảm giác phía dưới của thính giác học sinh; cô cần nói to hơn nữa.",
      "Do giọng nói của cô Lan đã vượt quá ngưỡng cảm giác phía trên làm học sinh bị tổn thương thính giác.",
      "Do thính giác học sinh bị triệt tiêu hoàn toàn khả năng thích ứng với âm thanh."
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Do thính giác học sinh thích ứng với kích thích âm thanh kéo dài không đổi cường độ khiến độ nhạy cảm giảm xuống; cô Lan cần chủ động thay đổi nhịp điệu, ngữ điệu (trầm/bổng/nhấn giọng) và dùng các khoảng lặng sư phạm..",
    "source": "101-150.docx",
    "id": 94,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 145,
    "question": "Trong tiết dạy học bằng máy chiếu tại phòng học đa năng, thầy Hùng nhận thấy khi chiếu các slide có phông nền trắng tinh kết hợp với chữ màu vàng chói dưới ánh đèn tuýp sáng rực, học sinh ở các dãy bàn cuối rất nhanh bị mỏi mắt, lơ đễnh và không ghi chép kịp. Vận dụng quy luật thích ứng và ngưỡng sai biệt thị giác, thầy Hùng nên điều chỉnh thiết kế bài giảng như thế nào để tối ưu khả năng tiếp thu của học sinh?",
    "options": [
      "Tăng tối đa độ sáng của máy chiếu và giữ nguyên chữ màu vàng để bắt buộc mắt học sinh tăng độ nhạy cảm.",
      "Tắt hoàn toàn tất cả đèn trong phòng học để mắt học sinh thích ứng tối đa với bóng tối.",
      "Sử dụng phông nền trung tính (xám nhạt/xanh navy) kết hợp màu chữ có độ tương phản rõ rệt (đạt ngưỡng sai biệt thị giác), giảm bớt ánh đèn trực tiếp chiếu vào màn chiếu để tránh làm thị giác bị suy giảm độ nhạy cảm do quá tải kích thích.",
      "Chuyển sang đọc chép hoàn toàn để loại bỏ ảnh hưởng của thị giác."
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Sử dụng phông nền trung tính (xám nhạt/xanh navy) kết hợp màu chữ có độ tương phản rõ rệt (đạt ngưỡng sai biệt thị giác), giảm bớt ánh đèn trực tiếp chiếu vào màn chiếu để tránh làm thị giác bị suy giảm độ nhạy cảm do quá tải kích thích..",
    "source": "101-150.docx",
    "id": 95,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 146,
    "question": "Trong một kỳ thi, câu hỏi trắc nghiệm yêu cầu thí sinh chọn 1 đáp án đúng nhất trong 4 phương án cho sẵn; trong khi câu hỏi tự luận yêu cầu thí sinh tự viết lại toàn bộ kiến thức mà không có gợi ý. Dưới góc độ các quá trình của trí nhớ, câu hỏi trắc nghiệm và câu hỏi tự luận lần lượt kiểm tra năng lực nào của thí sinh?",
    "options": [
      "Trắc nghiệm kiểm tra khả năng Ghi nhớ; Tự luận kiểm tra khả năng Gìn giữ.",
      "Trắc nghiệm kiểm tra khả năng Nhận lại (nhớ lại khi tri giác lại đối tượng); Tự luận kiểm tra khả năng Nhớ lại (tái hiện kiến thức không cần dựa vào sự tri giác đối tượng).",
      "Trắc nghiệm kiểm tra sự Quên; Tự luận kiểm tra sự Hồi ức.",
      "Cả hai dạng bài đều kiểm tra khả năng ghi nhớ không chủ định."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Trắc nghiệm kiểm tra khả năng Nhận lại (nhớ lại khi tri giác lại đối tượng); Tự luận kiểm tra khả năng Nhớ lại (tái hiện kiến thức không cần dựa vào sự tri giác đối tượng)..",
    "source": "101-150.docx",
    "id": 96,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 147,
    "question": "Khi ôn tập từ vựng tiếng Anh, một bạn học sinh không chỉ đọc lướt bằng mắt mà vừa nhìn từ, vừa đọc to thành tiếng, vừa tự tay chép từ vào vở và đặt câu minh họa. Cách ôn tập này đạt hiệu quả cao dựa trên nguyên tắc ôn tập nào?",
    "options": [
      "Ôn tập liên tục một môn duy nhất trong nhiều giờ.",
      "Ôn tập tích cực",
      "Ôn tập tiêu cực bằng cách tri giác đi tri giác lại tài liệu.",
      "Học thuộc lòng máy móc không qua tư duy."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Ôn tập tích cực.",
    "source": "101-150.docx",
    "id": 97,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 148,
    "question": "Một sinh viên chuẩn bị cho kỳ thi học kỳ bằng cách thực hiện nguyên tắc: Ngay sau mỗi buổi học trên lớp, sinh viên dành 15 phút tóm tắt lại bài, sau đó ôn rải rác vào cuối tuần và ôn lại lần nữa trước kỳ thi 1 tuần. Việc sinh viên chia nhỏ các đợt ôn tập ngay sau khi học là vận dụng quy luật tâm lý nào của trí nhớ?",
    "options": [
      "Quy luật về sự quên",
      "Quy luật ghi nhớ máy móc lặp lại liên tục.",
      "Quy luật quên hoàn toàn các ý chính.",
      "Hiện tượng học thuộc lòng thụ động."
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Quy luật về sự quên.",
    "source": "101-150.docx",
    "id": 98,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 149,
    "question": "Để ghi nhớ bài học Lịch sử dài 10 trang, thay vì đọc thuộc lòng từng câu từng chữ, sinh viên đã tóm tắt các sự kiện chính thành sơ đồ tư duy (Mindmap), phân chia nội dung thành các cụm ý logic và đặt tên cho từng phần. Phương pháp này vận dụng hình thức ghi nhớ nào?",
    "options": [
      "Ghi nhớ máy móc (học vẹt).",
      "Ghi nhớ có ý nghĩa",
      "Ghi nhớ không chủ định thụ động.",
      "Nhận lại thụ động trong môi trường thi."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Ghi nhớ có ý nghĩa.",
    "source": "101-150.docx",
    "id": 99,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 150,
    "question": "Giám đốc điều hành (CEO) trình bày trước toàn thể công ty về Tầm nhìn (Vision) đến năm 2030: Trở thành tập đoàn công nghệ xanh hàng đầu khu vực. Hình ảnh mục tiêu này tuy chưa có trong hiện tại nhưng rất rực rỡ, thực tế, có sức hút mạnh mẽ và kích thích toàn thể nhân viên nỗ lực hoàn thành chỉ tiêu kinh doanh từng tháng. Dưới góc độ tâm lý học, Tầm nhìn chiến lược này chính là biểu hiện của:",
    "options": [
      "Tưởng tượng tiêu cực hoang đường.",
      "Mơ mộng hão huyền không có căn cứ.",
      "Ước mơ và Lý tưởng",
      "Thao tác so sánh trực quan."
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Ước mơ và Lý tưởng.",
    "source": "101-150.docx",
    "id": 100,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 51,
    "question": "Mức độ thấp nhất trong đời sống tình cảm của cá nhân là:",
    "options": [
      "Xúc động",
      "Xúc cảm",
      "Màu sắc xúc cảm của cảm giác",
      "Say mê"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Màu sắc xúc cảm của cảm giác.",
    "source": "51-100.docx",
    "id": 101,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 52,
    "question": "Trong giờ Giáo dục công dân, giáo viên giảng về tính trung thực nhưng vẫn chấp nhận học sinh sao chép bài của nhau. Hạn chế lớn nhất là:",
    "options": [
      "Thiếu cơ hội thực hành hành vi trung thực",
      "Không thống nhất giữa lời dạy và cách ứng xử",
      "Chưa phản hồi rõ về hành vi sao chép",
      "Chưa xây dựng quy định đánh giá phù hợp"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Không thống nhất giữa lời dạy và cách ứng xử.",
    "source": "51-100.docx",
    "id": 102,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 53,
    "question": "Phản ánh tâm lý là một loại phản ánh đặc biệt vì:",
    "options": [
      "Thế giới khách quan tác động vào não người",
      "Tạo ra hình ảnh tâm lý sống động, sáng tạo và mang màu sắc cá nhân",
      "Tạo ra hình ảnh giống hoàn toàn với sự vật khách quan",
      "Chỉ diễn ra khi cá nhân có ý thức rõ ràng"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Tạo ra hình ảnh tâm lý sống động, sáng tạo và mang màu sắc cá nhân.",
    "source": "51-100.docx",
    "id": 103,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 54,
    "question": "Tri giác và tưởng tượng giống nhau ở điểm:",
    "options": [
      "Đều phản ánh trực tiếp sự vật đang tác động vào giác quan",
      "Đều phản ánh thế giới khách quan dưới hình thức hình ảnh và mang tính trực quan",
      "Đều chỉ tạo ra hình ảnh mới đối với cá nhân",
      "Đều phản ánh những thuộc tính bản chất của sự vật"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Đều phản ánh thế giới khách quan dưới hình thức hình ảnh và mang tính trực quan.",
    "source": "51-100.docx",
    "id": 104,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 55,
    "question": "Mỗi khi đến giờ kiểm tra, Phương cảm thấy hồi hộp, căng thẳng kéo dài trong suốt thời gian chờ làm bài. Hiện tượng này thuộc:",
    "options": [
      "Quá trình tâm lý",
      "Trạng thái tâm lý",
      "Thuộc tính tâm lý",
      "Hiện tượng vô thức"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Trạng thái tâm lý.",
    "source": "51-100.docx",
    "id": 105,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 56,
    "question": "Một học sinh có năng lực học tập tốt nhưng thường vi phạm nội quy. Gia đình cho rằng nguyên nhân hoàn toàn do “tính cách bẩm sinh”, còn giáo viên cho rằng chỉ cần phê bình nghiêm khắc là đủ. Nhận định nào phù hợp nhất với quan điểm tâm lý học về sự hình thành nhân cách?",
    "options": [
      "Nhân cách hoàn toàn do di truyền quyết định nên giáo dục khó tạo ra thay đổi",
      "Nhân cách chỉ do giáo dục quyết định, không liên quan đến hoạt động của cá nhân",
      "Cần xem xét tổng hợp di truyền, môi trường, giáo dục, hoạt động và giao tiếp; trong đó tổ chức hoạt động tích cực và tự giáo dục có ý nghĩa trực tiếp",
      "Chỉ cần thay đổi môi trường vật chất là có thể thay đổi nhân cách của học sinh"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Cần xem xét tổng hợp di truyền, môi trường, giáo dục, hoạt động và giao tiếp; trong đó tổ chức hoạt động tích cực và tự giáo dục có ý nghĩa trực tiếp.",
    "source": "51-100.docx",
    "id": 106,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 57,
    "question": "Dưới góc độ tâm lý học, bản chất của hoạt động dạy học là:",
    "options": [
      "Quá trình tổ chức truyền đạt và tiếp nhận tri thức",
      "Quá trình tương tác có mục đích nhằm tạo thay đổi ở người học",
      "Quá trình tổ chức ghi nhớ và tái hiện nội dung học tập",
      "Quá trình kiểm tra, điều chỉnh và quản lý hoạt động học"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Quá trình tương tác có mục đích nhằm tạo thay đổi ở người học.",
    "source": "51-100.docx",
    "id": 107,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 58,
    "question": "Phản ánh là:",
    "options": [
      "Sự sao chụp nguyên vẹn hệ thống vật chất này sang hệ thống vật chất khác",
      "Sự tác động qua lại giữa các hệ thống vật chất và để lại dấu vết ở các hệ thống đó",
      "Dấu vết của một hệ thống vật chất để lại trên hệ thống vật chất khác",
      "Sự biến đổi đơn phương của một hệ thống vật chất"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Sự tác động qua lại giữa các hệ thống vật chất và để lại dấu vết ở các hệ thống đó.",
    "source": "51-100.docx",
    "id": 108,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 59,
    "question": "Điều kiện cần và đủ để xuất hiện hiện tượng tâm lý người là:",
    "options": [
      "Có thế giới khách quan và có não người",
      "Não người hoạt động bình thường",
      "Thế giới khách quan tác động vào não người đang hoạt động bình thường",
      "Con người sống trong môi trường tự nhiên"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Thế giới khách quan tác động vào não người đang hoạt động bình thường.",
    "source": "51-100.docx",
    "id": 109,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 60,
    "question": "Sự hình thành thế giới quan phản ánh bước chuyển:",
    "options": [
      "Từ suy nghĩ cụ thể sang quan tâm vấn đề xã hội",
      "Từ tiếp nhận thụ động sang xây dựng hệ thống niềm tin",
      "Từ ảnh hưởng gia đình sang tiếp nhận nhiều nguồn giá trị",
      "Từ đánh giá cảm tính sang lập luận khái quát hơn"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Từ tiếp nhận thụ động sang xây dựng hệ thống niềm tin.",
    "source": "51-100.docx",
    "id": 110,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 61,
    "question": "Hai học sinh có cùng năng lực nhưng một em tin mình có thể giải bài khó và kiên trì hơn. Khác biệt chủ yếu nằm ở:",
    "options": [
      "Khả năng ghi nhớ.",
      "Mức độ tự hiệu quả.",
      "Chiến lược học tập.",
      "Động cơ thành tích."
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Mức độ tự hiệu quả..",
    "source": "51-100.docx",
    "id": 111,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 62,
    "question": "Tri giác phản ánh:",
    "options": [
      "Từng thuộc tính riêng lẻ của sự vật, hiện tượng",
      "Trọn vẹn các thuộc tính bên ngoài của sự vật, hiện tượng",
      "Những thuộc tính bản chất của sự vật, hiện tượng",
      "Những mối liên hệ có tính quy luật của sự vật, hiện tượng"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Trọn vẹn các thuộc tính bên ngoài của sự vật, hiện tượng.",
    "source": "51-100.docx",
    "id": 112,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 63,
    "question": "Môi trường lớp học an toàn về tâm lý có ý nghĩa chủ yếu là:",
    "options": [
      "Tạo điều kiện để học sinh tham gia nhiệm vụ phù hợp với khả năng và hạn chế những trải nghiệm thất bại trong học tập",
      "Giúp học sinh cảm thấy thoải mái khi trình bày ý kiến và được giảm bớt các yêu cầu đánh giá mang tính cạnh tranh",
      "Giúp học sinh cảm thấy được tôn trọng, dám bày tỏ ý kiến, chấp nhận sai sót và tiếp nhận phản hồi để tiến bộ",
      "Tạo điều kiện để học sinh tự lựa chọn cách ứng xử và tự quyết định mức độ tuân thủ các quy tắc của lớp học"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Giúp học sinh cảm thấy được tôn trọng, dám bày tỏ ý kiến, chấp nhận sai sót và tiếp nhận phản hồi để tiến bộ.",
    "source": "51-100.docx",
    "id": 113,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 64,
    "question": "Một giáo viên yêu cầu học sinh tự đánh giá bài làm của mình trước khi nộp. Nhiều học sinh phát hiện lỗi và chủ động sửa lại mặc dù giáo viên chưa nhận xét. Hiện tượng trên phản ánh đặc điểm nào của ý thức?",
    "options": [
      "Ý thức phản ánh hiện thực khách quan",
      "Ý thức giúp con người tự nhận thức và tự điều chỉnh hoạt động",
      "Ý thức chỉ được hình thành thông qua giáo dục",
      "Ý thức là tổng hợp của các quá trình nhận thức"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Ý thức giúp con người tự nhận thức và tự điều chỉnh hoạt động.",
    "source": "51-100.docx",
    "id": 114,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 65,
    "question": "Trong cấu trúc tâm lý của hoạt động học, thao tác học tập là:",
    "options": [
      "Mục tiêu cụ thể của hành động học",
      "Cách thực hiện hành động trong những điều kiện nhất định",
      "Yếu tố thúc đẩy học sinh tham gia học tập",
      "Kết quả thu được sau quá trình thực hiện nhiệm vụ"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Cách thực hiện hành động trong những điều kiện nhất định.",
    "source": "51-100.docx",
    "id": 115,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 66,
    "question": "Tri giác và tưởng tượng giống nhau là:",
    "options": [
      "Mang bản chất xã hội",
      "Đều mang tính trực quan",
      "Đều phản ánh thế giới bằng hình ảnh",
      "Cả A, B và C"
    ],
    "answer": 3,
    "explanation": "Ý cần ghi nhớ: Cả A, B và C.",
    "source": "51-100.docx",
    "id": 116,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 67,
    "question": "Sau hai bài kiểm tra chưa tốt, An nhận ra phương pháp học thuộc không còn hiệu quả. Hành động nào thể hiện học tập tự chủ nhất?",
    "options": [
      "Trao đổi với giáo viên để lựa chọn phương pháp học phù hợp hơn",
      "Thay đổi cách ghi nhớ và tăng thời gian ôn tập",
      "Lập kế hoạch mới, làm bài tập thử và theo dõi những điểm còn yếu",
      "Học cùng bạn để nhận phản hồi thường xuyên hơn"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Lập kế hoạch mới, làm bài tập thử và theo dõi những điểm còn yếu.",
    "source": "51-100.docx",
    "id": 117,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 68,
    "question": "Hiện tượng ghen tuông trong tình yêu thường chứa đựng đồng thời tình yêu, sự giận dữ, lo lắng và nghi ngờ. Đây là biểu hiện của:",
    "options": [
      "Quy luật thích ứng",
      "Quy luật pha trộn",
      "Quy luật lây lan",
      "Quy luật di chuyển"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Quy luật pha trộn.",
    "source": "51-100.docx",
    "id": 118,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 69,
    "question": "Vùng não liên quan đến kiểm soát hành vi, lập kế hoạch và điều hòa cảm xúc là:",
    "options": [
      "Hạch hạnh nhân",
      "Vỏ não trước trán",
      "Tiểu não",
      "Thùy chẩm"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Vỏ não trước trán.",
    "source": "51-100.docx",
    "id": 119,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 70,
    "question": "Trong giờ Vật lý, học sinh quan sát nhiều thí nghiệm khác nhau và rút ra kết luận: “Khi lực tác dụng tăng thì gia tốc cũng tăng.” Quá trình tâm lý giữ vai trò quyết định để hình thành kết luận trên là:",
    "options": [
      "Tri giác",
      "Chú ý",
      "Tư duy",
      "Trí nhớ"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Tư duy.",
    "source": "51-100.docx",
    "id": 120,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 71,
    "question": "Một học sinh diễn đạt kiến thức bằng lời của mình, phân biệt khái niệm gần nhau và liên hệ kiến thức cũ. Điều này cho thấy:",
    "options": [
      "Học sinh đã hình thành biểu tượng ban đầu",
      "Học sinh đã hiểu và xử lý thông tin tương đối sâu",
      "Học sinh đã ghi nhớ kiến thức theo hệ thống",
      "Học sinh đã hoàn thành toàn bộ quá trình lĩnh hội"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Học sinh đã hiểu và xử lý thông tin tương đối sâu.",
    "source": "51-100.docx",
    "id": 121,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 72,
    "question": "Câu thơ: “Hiền dữ phải đâu là tính sẵn Phần nhiều do giáo dục mà nên” nhấn mạnh vai trò của yếu tố nào đối với sự hình thành và phát triển nhân cách?",
    "options": [
      "Di truyền",
      "Môi trường tự nhiên",
      "Giáo dục",
      "Hoạt động tự phát"
    ],
    "answer": 2,
    "explanation": "Câu thơ nhấn mạnh giáo dục có vai trò quan trọng trong hình thành nhân cách.",
    "source": "51-100.docx",
    "id": 122,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Giải thích bổ sung"
  },
  {
    "number": 73,
    "question": "Một học sinh phản ứng gay gắt sau khi bị giáo viên phê bình trước lớp. Cách xử lý nào phù hợp nhất?",
    "options": [
      "Tiếp tục phân tích lỗi trước lớp để học sinh hiểu rõ hậu quả và tránh tái phạm",
      "Yêu cầu học sinh ổn định cảm xúc, xin lỗi ngay và thực hiện đúng quy định của lớp",
      "Giữ bình tĩnh, tạm dừng đối đầu, sau đó trao đổi riêng để tìm hiểu nguyên nhân và đưa ra phản hồi cụ thể, mang tính xây dựng",
      "Chuyển sang nội dung khác, chờ học sinh bình tĩnh rồi để em tự rút kinh nghiệm từ sự việc"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Giữ bình tĩnh, tạm dừng đối đầu, sau đó trao đổi riêng để tìm hiểu nguyên nhân và đưa ra phản hồi cụ thể, mang tính xây dựng.",
    "source": "51-100.docx",
    "id": 123,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 74,
    "question": "Giáo viên đưa cho học sinh một bức tranh trong 10 giây rồi yêu cầu: (1) mô tả nội dung bức tranh; (2) xác định chủ đề chính và (3) giải thích thông điệp tác giả muốn truyền tải. Kết quả cho thấy hầu hết học sinh đều mô tả đúng hình ảnh nhưng chỉ một số ít xác định đúng thông điệp. Giải thích nào dưới đây phản ánh đúng nhất bản chất tâm lý của hiện tượng?",
    "options": [
      "Tri giác và tư duy diễn ra độc lập, việc hiểu thông điệp hoàn toàn phụ thuộc vào trí nhớ",
      "Tri giác cung cấp hình ảnh trực quan, còn tư duy giúp phát hiện bản chất và các mối liên hệ ẩn sau hình ảnh",
      "Chỉ những người có trí nhớ tốt mới hình thành được tư duy",
      "Quá trình tư duy chỉ diễn ra sau khi quá trình ghi nhớ kết thúc"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Tri giác cung cấp hình ảnh trực quan, còn tư duy giúp phát hiện bản chất và các mối liên hệ ẩn sau hình ảnh.",
    "source": "51-100.docx",
    "id": 124,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 75,
    "question": "Việc hướng dẫn học sinh chia nhỏ nhiệm vụ và theo dõi tiến độ nhằm:",
    "options": [
      "Giúp học sinh tuân thủ kế hoạch và giảm trì hoãn",
      "Tạo giàn giáo phát triển khả năng tự điều chỉnh",
      "Giúp giáo viên kiểm soát quá trình thực hiện nhiệm vụ",
      "Làm giảm độ khó để học sinh dễ hoàn thành hơn"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Tạo giàn giáo phát triển khả năng tự điều chỉnh.",
    "source": "51-100.docx",
    "id": 125,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 76,
    "question": "Đối tượng của tâm lý học là:",
    "options": [
      "Các quy luật phát triển của sự vật, hiện tượng",
      "Sự hình thành và phát triển của loài người",
      "Hiện tượng tâm lý",
      "Các sự vật, hiện tượng trong hiện thực khách quan"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Hiện tượng tâm lý.",
    "source": "51-100.docx",
    "id": 126,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 77,
    "question": "Ở lớp 9A, giáo viên nhận thấy ba nhóm học sinh có những khó khăn khác nhau: nhóm 1 đã hiểu bài nhưng còn thiếu tự tin khi trình bày; nhóm 2 tham gia hoạt động tích cực nhưng các kết luận đưa ra chưa có đủ căn cứ; nhóm 3 còn hạn chế về kiến thức nền. Cách tổ chức hỗ trợ nào sau đây là phù hợp nhất?",
    "options": [
      "Giao cho tất cả các nhóm cùng một nhiệm vụ và tăng mức hỗ trợ chung.",
      "Phân nhóm theo học lực và giao cho mỗi nhóm một nhiệm vụ hoàn toàn khác nhau.",
      "Thiết kế hình thức hỗ trợ phù hợp với khó khăn của từng nhóm nhưng vẫn duy trì mục tiêu học tập chung.",
      "Điều chỉnh chuẩn đầu ra riêng cho từng nhóm theo năng lực hiện tại."
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Thiết kế hình thức hỗ trợ phù hợp với khó khăn của từng nhóm nhưng vẫn duy trì mục tiêu học tập chung..",
    "source": "51-100.docx",
    "id": 127,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 78,
    "question": "Tư duy phản ánh:",
    "options": [
      "Những thuộc tính bên ngoài riêng lẻ của sự vật, hiện tượng",
      "Những thuộc tính bản chất và những mối liên hệ có tính quy luật của sự vật, hiện tượng",
      "Trọn vẹn hình thức bên ngoài của sự vật, hiện tượng",
      "Những trạng thái cảm xúc của cá nhân"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Những thuộc tính bản chất và những mối liên hệ có tính quy luật của sự vật, hiện tượng.",
    "source": "51-100.docx",
    "id": 128,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 79,
    "question": "Hình ảnh bản thân của học sinh THCS bao gồm nhận thức của các em về:",
    "options": [
      "Những đặc điểm ngoại hình",
      "Năng lực học tập",
      "Ngoại hình, năng lực, phẩm chất, vai trò và vị trí xã hội",
      "Vị trí của bản thân trong gia đình"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Ngoại hình, năng lực, phẩm chất, vai trò và vị trí xã hội.",
    "source": "51-100.docx",
    "id": 129,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 80,
    "question": "Trong một lớp học, khi một học sinh tỏ ra lo lắng trước bài kiểm tra, nhiều học sinh khác cũng bắt đầu căng thẳng. Giáo viên bình tĩnh hướng dẫn cả lớp hít thở, nhắc lại cách làm bài và tạo không khí tích cực. Tình huống này đồng thời thể hiện:",
    "options": [
      "Quy luật lây lan của tình cảm và vai trò điều chỉnh của giao tiếp",
      "Quy luật di chuyển của tình cảm và tính ổn định của tri giác",
      "Quy luật thích ứng của cảm giác và vai trò của trí nhớ",
      "Quy luật tương phản của tình cảm và vai trò của di truyền"
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Quy luật lây lan của tình cảm và vai trò điều chỉnh của giao tiếp.",
    "source": "51-100.docx",
    "id": 130,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 81,
    "question": "Giáo viên chia bài học thành nhiều phần nhỏ và hướng dẫn từng bước trước nhiệm vụ phức tạp. Biện pháp này chủ yếu nhằm:",
    "options": [
      "Giảm tải nhận thức cho học sinh",
      "Tăng khả năng ghi nhớ từng nội dung",
      "Duy trì động cơ trong quá trình học",
      "Tăng mức độ tham gia của học sinh"
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Giảm tải nhận thức cho học sinh.",
    "source": "51-100.docx",
    "id": 131,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 82,
    "question": "Những đứa trẻ do động vật nuôi từ nhỏ không có được tâm lý người vì:",
    "options": [
      "Môi trường sống quy định bản chất tâm lý người",
      "Các dạng hoạt động và giao tiếp quy định trực tiếp sự hình thành tâm lý người",
      "Các mối quan hệ xã hội quy định bản chất tâm lý người",
      "Cả A, B và C"
    ],
    "answer": 3,
    "explanation": "Ý cần ghi nhớ: Cả A, B và C.",
    "source": "51-100.docx",
    "id": 132,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 83,
    "question": "H là học sinh lớp 10B, thời gian gần đây thường xuyên xin nghỉ hoặc tìm lý do để không tham gia các tiết Thể dục, trong khi vẫn học tập và tham gia bình thường ở các môn học khác. Giáo viên thể dục cho rằng H thiếu tích cực, còn giáo viên chủ nhiệm nhận thấy em trở nên tự ti, thu mình và thường đeo khẩu trang và tránh xuất hiện trong các hoạt động chụp ảnh cùng lớp. Phương án hỗ trợ nào dưới đây là phù hợp nhất?",
    "options": [
      "Trao đổi với gia đình để theo dõi thêm tình trạng sức khỏe của H.",
      "Tạm thời giảm yêu cầu vận động và tiếp tục quan sát phản ứng của H trong các tiết học.",
      "Trao đổi riêng với H để tìm hiểu những băn khoăn liên quan đến hình ảnh cơ thể, từ đó thống nhất cách tham gia môn học phù hợp.",
      "Sắp xếp để H tham gia cùng nhóm bạn thân nhằm giúp em cảm thấy thoải mái hơn."
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Trao đổi riêng với H để tìm hiểu những băn khoăn liên quan đến hình ảnh cơ thể, từ đó thống nhất cách tham gia môn học phù hợp..",
    "source": "51-100.docx",
    "id": 133,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 84,
    "question": "Yếu tố giữ vai trò quyết định trực tiếp đối với sự hình thành và phát triển tâm lý người là:",
    "options": [
      "Bẩm sinh và di truyền",
      "Môi trường tự nhiên",
      "Hoạt động và giao tiếp",
      "Sự trưởng thành về cơ thể"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Hoạt động và giao tiếp.",
    "source": "51-100.docx",
    "id": 134,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 85,
    "question": "Tình bạn thân có vai trò quan trọng đối với học sinh THCS chủ yếu vì:",
    "options": [
      "Giúp học sinh mở rộng giao tiếp xã hội, giảm dần sự phụ thuộc tình cảm vào cha mẹ và giáo viên",
      "Tạo điều kiện để học sinh chia sẻ cảm xúc, nhận được sự đồng cảm và củng cố cảm nhận tích cực về bản thân",
      "Giúp học sinh thống nhất quan điểm, hạn chế bất đồng và duy trì sự ổn định trong các mối quan hệ xã hội",
      "Tạo ra một nguồn đánh giá tương đối độc lập, giúp học sinh thay thế ảnh hưởng của người lớn trong quá trình phát triển"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Tạo điều kiện để học sinh chia sẻ cảm xúc, nhận được sự đồng cảm và củng cố cảm nhận tích cực về bản thân.",
    "source": "51-100.docx",
    "id": 135,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 86,
    "question": "Một học sinh thường xuyên được cha mẹ làm thay mọi việc. Ở trường, em ít chủ động, dễ bỏ cuộc khi gặp bài khó và luôn chờ giáo viên hướng dẫn từng bước. Biện pháp giáo dục phù hợp nhất là:",
    "options": [
      "Tiếp tục làm thay để tránh cho học sinh thất bại",
      "Giao nhiệm vụ vừa sức, hướng dẫn ban đầu, tăng dần mức độ tự lập và khuyến khích học sinh tự đánh giá kết quả",
      "Phê bình trước lớp để học sinh có động lực thay đổi",
      "Chỉ cung cấp thêm kiến thức lý thuyết về tính tự lập"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Giao nhiệm vụ vừa sức, hướng dẫn ban đầu, tăng dần mức độ tự lập và khuyến khích học sinh tự đánh giá kết quả.",
    "source": "51-100.docx",
    "id": 136,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 87,
    "question": "Trong hoạt động dạy học, vai trò chủ yếu của giáo viên là:",
    "options": [
      "Hướng dẫn học sinh hoàn thành những nhiệm vụ phức tạp",
      "Thiết kế, tổ chức, định hướng và hỗ trợ hoạt động học",
      "Cung cấp nội dung chính xác và giải thích kiến thức trọng tâm",
      "Theo dõi, điều chỉnh và duy trì kỷ luật trong lớp học"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Thiết kế, tổ chức, định hướng và hỗ trợ hoạt động học.",
    "source": "51-100.docx",
    "id": 137,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 88,
    "question": "“Khi cô ấy nhắc lại chuyện xưa, tôi mới dần dần nhận ra cô ấy là ai.” Hiện tượng này thể hiện:",
    "options": [
      "Quên hoàn toàn",
      "Quên tạm thời",
      "Quên cục bộ",
      "Không có sự quên"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Quên tạm thời.",
    "source": "51-100.docx",
    "id": 138,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 89,
    "question": "N., học sinh lớp 8A, muốn tự sắp xếp thời gian học của mình nhưng cha mẹ luôn lập thời gian biểu chi tiết và yêu cầu em thực hiện đúng. Gần đây N. thường tranh luận và ít hợp tác hơn trước. Cách xử lý nào phù hợp nhất?",
    "options": [
      "Tiếp tục duy trì thời gian biểu hiện tại nhưng giải thích rõ mục đích của từng quy định để N. hiểu và hợp tác hơn",
      "Trao cho N. quyền tự quyết nhiều hơn đối với những khoảng thời gian phù hợp, đồng thời thống nhất với em các nguyên tắc và trách nhiệm cần thực hiện",
      "Cùng N. trao đổi về mục tiêu học tập, thống nhất kế hoạch trên cơ sở ý kiến của cả hai bên và điều chỉnh định kỳ khi cần thiết",
      "Giảm dần sự kiểm soát để N. tự chịu trách nhiệm hoàn toàn về việc học và sinh hoạt của mình"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Cùng N. trao đổi về mục tiêu học tập, thống nhất kế hoạch trên cơ sở ý kiến của cả hai bên và điều chỉnh định kỳ khi cần thiết.",
    "source": "51-100.docx",
    "id": 139,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 90,
    "question": "Hai học sinh cùng nghe một bài hát. Một em cảm thấy bài hát vui vẻ, tích cực, trong khi em còn lại cảm thấy buồn và nhớ đến một kỷ niệm cũ. Sự khác nhau trong cảm nhận của hai học sinh phản ánh đặc điểm nào của hiện tượng tâm lý?",
    "options": [
      "Hình ảnh tâm lý mang tính chủ thể, phụ thuộc vào kinh nghiệm, hoàn cảnh và đặc điểm riêng của mỗi cá nhân",
      "Mọi người luôn có cảm nhận giống nhau trước cùng một sự vật, hiện tượng",
      "Tâm lý con người chỉ phụ thuộc vào đặc điểm của sự vật tác động",
      "Sự khác nhau trong cảm nhận chứng tỏ một trong hai học sinh đã tri giác sai"
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Hình ảnh tâm lý mang tính chủ thể, phụ thuộc vào kinh nghiệm, hoàn cảnh và đặc điểm riêng của mỗi cá nhân.",
    "source": "51-100.docx",
    "id": 140,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 91,
    "question": "Vùng não có vai trò nổi bật trong lập kế hoạch, kiểm soát xung động và ra quyết định là:",
    "options": [
      "Hạch hạnh nhân, liên quan đến xử lý cảm xúc",
      "Vỏ não trước trán, liên quan đến chức năng điều hành",
      "Thùy chẩm, liên quan đến xử lý thông tin thị giác",
      "Tiểu não, liên quan đến phối hợp và điều chỉnh vận động"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Vỏ não trước trán, liên quan đến chức năng điều hành.",
    "source": "51-100.docx",
    "id": 141,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 92,
    "question": "Tâm lý con người là:",
    "options": [
      "Cơ chế của não",
      "Chức năng của não",
      "Cấu tạo của não",
      "Sản phẩm vật chất của não"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Chức năng của não.",
    "source": "51-100.docx",
    "id": 142,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 93,
    "question": "Trong giờ Sinh học, phần lớn học sinh chưa biết bắt đầu nhiệm vụ phân tích ô nhiễm nguồn nước. Giáo viên đưa sơ đồ gợi ý, đặt câu hỏi định hướng rồi giảm dần hỗ trợ. Biện pháp này phù hợp nhất với:",
    "options": [
      "Học tập khám phá có hướng dẫn",
      "Vùng phát triển gần và giàn giáo học tập",
      "Dạy học phân hóa theo năng lực",
      "Học tập hợp tác theo nhóm"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Vùng phát triển gần và giàn giáo học tập.",
    "source": "51-100.docx",
    "id": 143,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 94,
    "question": "Câu ca dao: “Yêu nhau yêu cả đường đi Ghét nhau ghét cả tông chi họ hàng” thể hiện quy luật nào của tình cảm?",
    "options": [
      "Quy luật lây lan",
      "Quy luật di chuyển",
      "Quy luật tương phản",
      "Quy luật thích ứng"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Quy luật di chuyển.",
    "source": "51-100.docx",
    "id": 144,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 95,
    "question": "Hình ảnh bản thân của học sinh THCS thường chưa ổn định chủ yếu vì:",
    "options": [
      "Học sinh chưa có khả năng nhận biết ngoại hình",
      "Học sinh thường xuyên so sánh mình với người khác và chịu ảnh hưởng từ đánh giá xã hội",
      "Học sinh không quan tâm đến ý kiến của người khác",
      "Học sinh đã hoàn toàn hình thành hệ giá trị cá nhân"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Học sinh thường xuyên so sánh mình với người khác và chịu ảnh hưởng từ đánh giá xã hội.",
    "source": "51-100.docx",
    "id": 145,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 96,
    "question": "Hai trẻ sinh đôi cùng lớn lên trong một gia đình. Một trẻ thường xuyên được cha mẹ khuyến khích đặt câu hỏi, được giao việc phù hợp với khả năng và được khen ngợi đúng lúc. Trẻ còn lại ít được giao tiếp, ít được tham gia hoạt động và chủ yếu học thông qua việc nghe người lớn chỉ bảo. Sau nhiều năm, khả năng giao tiếp và giải quyết vấn đề của hai trẻ có sự khác biệt rõ rệt. Kết luận nào dưới đây phản ánh đúng nhất quan điểm của tâm lý học hiện đại?",
    "options": [
      "Di truyền quyết định hoàn toàn sự phát triển tâm lý",
      "Môi trường quyết định hoàn toàn sự phát triển tâm lý",
      "Sự phát triển tâm lý là kết quả tác động qua lại giữa di truyền, môi trường, giáo dục và hoạt động của cá nhân",
      "Giáo dục quyết định hoàn toàn sự phát triển tâm lý"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Sự phát triển tâm lý là kết quả tác động qua lại giữa di truyền, môi trường, giáo dục và hoạt động của cá nhân.",
    "source": "51-100.docx",
    "id": 146,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 97,
    "question": "Trong đánh giá vì học tập, mục tiêu quan trọng nhất là:",
    "options": [
      "Xác định mức độ đạt chuẩn của học sinh",
      "Thu thập minh chứng để hỗ trợ sự tiến bộ",
      "Phân loại kết quả theo năng lực học tập",
      "Điều chỉnh nội dung kiểm tra cho phù hợp"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Thu thập minh chứng để hỗ trợ sự tiến bộ.",
    "source": "51-100.docx",
    "id": 147,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 98,
    "question": "Điền từ phù hợp vào dấu “...” trong câu: Tri giác của cá nhân không thể đồng thời phản ánh tất cả các sự vật đang trực tiếp tác động, mà chỉ... một số tác động trong đó để phản ánh.",
    "options": [
      "Lựa chọn",
      "Xem xét",
      "Tách ra",
      "Nhấn mạnh"
    ],
    "answer": 0,
    "explanation": "Ý cần ghi nhớ: Lựa chọn.",
    "source": "51-100.docx",
    "id": 148,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 99,
    "question": "P., học sinh lớp 6A, trước đây luôn đạt kết quả học tập tốt ở tiểu học. Sau khi lên THCS, P. phải học với nhiều giáo viên, ít được lựa chọn cách thực hiện nhiệm vụ và thường xuyên so sánh điểm số với các bạn. Sau một học kỳ, P. dần mất hứng thú học tập và chỉ học để đối phó. Nguyên nhân nào giải thích phù hợp nhất hiện tượng này?",
    "options": [
      "Sự thay đổi môi trường học tập làm giảm cảm giác thành công ban đầu và khiến động cơ học tập của P. suy giảm",
      "Môi trường học tập chưa đáp ứng đầy đủ nhu cầu về tự chủ, cảm nhận năng lực và gắn kết, làm giảm động cơ học tập nội tại của P.",
      "Việc học với nhiều giáo viên và yêu cầu học tập cao hơn khiến P. gặp khó khăn trong việc thích nghi với phương pháp học mới",
      "Việc thường xuyên so sánh thành tích với bạn bè khiến P. tập trung nhiều vào điểm số hơn là giá trị của việc học"
    ],
    "answer": 1,
    "explanation": "Ý cần ghi nhớ: Môi trường học tập chưa đáp ứng đầy đủ nhu cầu về tự chủ, cảm nhận năng lực và gắn kết, làm giảm động cơ học tập nội tại của P..",
    "source": "51-100.docx",
    "id": 149,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 100,
    "question": "Đặc điểm nào không đặc trưng cho tình cảm?",
    "options": [
      "Là một thuộc tính tâm lý",
      "Chỉ có ở người",
      "Ở dạng tiềm tàng",
      "Có tính nhất thời, đa dạng"
    ],
    "answer": 2,
    "explanation": "Ý cần ghi nhớ: Ở dạng tiềm tàng.",
    "source": "51-100.docx",
    "id": 150,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Chưa có lời giải riêng trong tài liệu"
  },
  {
    "number": 1,
    "question": "Căn cứ vào thời gian tồn tại và vị trí tương đối trong nhân cách, hiện tượng tâm lí được chia thành những loại nào?",
    "options": [
      "Cảm giác, tri giác và tư duy.",
      "Nhận thức cảm tính, nhận thức lí tính và ý chí.",
      "Ý thức, vô thức và tự ý thức.",
      "Quá trình tâm lí, trạng thái tâm lí và thuộc tính tâm lí."
    ],
    "answer": 3,
    "explanation": "Dựa trên thời gian tồn tại và vị trí tương đối trong nhân cách, hiện tượng tâm lí chia thành 3 nhóm theo độ bền vững tăng dần: Quá trình tâm lí, Trạng thái tâm lí và Thuộc tính tâm lí.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 151,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 2,
    "question": "Để giúp học sinh hình thành khái niệm khoa học chuẩn xác, giáo viên cần tổ chức cho các em thực hiện tốt các thao tác tư duy nào?",
    "options": [
      "Tăng cường các hình thức tưởng tượng tích cực, mơ mộng và liên tưởng ngẫu nhiên.",
      "Phân tích, tổng hợp, trừu tượng hóa và khái quát hóa những thuộc tính bản chất của đối tượng.",
      "Ghi nhớ máy móc các định nghĩa trong sách giáo khoa và thuộc lòng các bài giải mẫu.",
      "Quan sát các biểu tượng bên ngoài của sự vật hiện tượng mà không cần so sánh hay tổng hợp thông tin."
    ],
    "answer": 1,
    "explanation": "Hình thành khái niệm khoa học đòi hỏi phải gạt bỏ dấu hiệu bề ngoài, giữ lại dấu hiệu bản chất thông qua phân tích, tổng hợp, trừu tượng hóa và khái quát hóa.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 152,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 3,
    "question": "Xuất phát từ đặc điểm tính chủ thể của tâm lí người, nhà giáo dục cần tuân thủ yêu cầu nào trong quá trình giảng dạy?",
    "options": [
      "Các đặc điểm tâm sinh lí cá biệt của cá nhân là không quan trọng.",
      "Đánh giá học sinh qua điểm số học thuộc lòng.",
      "Áp dụng nguyên tắc sát đối tượng, tôn trọng học sinh.",
      "Áp dụng một phương pháp chung cho mọi học sinh."
    ],
    "answer": 2,
    "explanation": "Tâm lí người mang tính chủ thể nên cùng một tác động giáo dục nhưng mỗi học sinh có phản ứng khác nhau; nhà giáo dục cần hiểu rõ từng cá nhân và tôn trọng sự khác biệt.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 153,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 4,
    "question": "Một học sinh lớp 7 có chiều cao tăng vọt nhưng thường xuyên lóng ngóng, hay làm rơi vỡ đồ dùng học tập và dễ mệt mỏi khi lao động nặng. Hiện tượng này được giải thích bởi đặc điểm sinh lý nào?",
    "options": [
      "Tuyến sinh dục ngừng hoạt động tạm thời gây ra sự rối loạn chức năng điều khiển của tiểu não.",
      "Quá trình ức chế trên vỏ não diễn ra quá mạnh làm kìm hãm sự phối hợp vận động của các chi.",
      "Sự cốt hóa hoàn toàn của hệ xương khiến cơ thể mất đi tính linh hoạt trong các thao tác vận động.",
      "Hệ xương phát triển nhanh nhưng không cân đối với hệ cơ và hệ tim mạch phát triển chậm hơn."
    ],
    "answer": 3,
    "explanation": "Ở đầu tuổi thiếu niên (lớp 7), xương dài ra nhanh làm thay đổi tỉ lệ cơ thể trong khi hệ cơ và hệ tim mạch phát triển chậm hơn, gây vụng về vận động và mau mệt.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 154,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 5,
    "question": "Cấu trúc tâm lí của tính cách bao gồm hệ thống nào dưới đây?",
    "options": [
      "Hệ thống cường độ, nhịp độ của các hoạt động tâm lý và sắc thái hành vi bẩm sinh của cá nhân.",
      "Hệ thống thái độ đối với hiện thực và hệ thống hành vi, cử chỉ, cách nói năng tương ứng.",
      "Hệ thống các phản xạ không điều kiện và có điều kiện bẩm sinh.",
      "Hệ thống tốc độ thần kinh hưng phấn và ức chế ở hệ thần kinh trung ương."
    ],
    "answer": 1,
    "explanation": "Tính cách là sự thống nhất giữa hệ thống thái độ đối với hiện thực và hệ thống hành vi, cử chỉ, cách nói năng tương ứng.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 155,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 6,
    "question": "Luận điểm nào sau đây phản ánh đúng quan điểm của Thuyết hội tụ hai yếu tố về sự phát triển tâm lý trẻ em?",
    "options": [
      "Giáo dục giữ vai trò chủ đạo, định hướng và dẫn dắt sự phát triển của cả di truyền lẫn môi trường.",
      "Hoạt động tích cực của cá nhân là yếu tố quyết định trực tiếp sự hình thành các thuộc tính tâm lý.",
      "Di truyền giữ vai trò chủ yếu, còn môi trường là điều kiện biến yếu tố có sẵn thành hiện thực.",
      "Môi trường quyết định trực tiếp nhân cách, còn di truyền chỉ đóng vai trò là chất xúc tác phụ trợ."
    ],
    "answer": 2,
    "explanation": "Thuyết hội tụ hai yếu tố (W. Stern) xem di truyền giữ vai trò quyết định chủ yếu, còn môi trường chỉ là điều kiện hiện thực hóa các yếu tố có sẵn.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 156,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 7,
    "question": "Để xây dựng uy tín chân chính trước học sinh và phụ huynh, người giáo viên trẻ cần tập trung rèn luyện nhóm yếu tố nào sau đây?",
    "options": [
      "Chỉ tập trung nâng cao trình độ chuyên môn sâu mà không cần quan tâm đến đời sống tình cảm của học sinh.",
      "Sử dụng biện pháp trấn áp nghiêm khắc để học sinh luôn nể sợ và tuyệt đối phục tùng mọi mệnh lệnh.",
      "Tận tụy với nghề, đối xử công bằng, không ngừng trau dồi chuyên môn và giữ tác phong mô phạm.",
      "Tạo mối quan hệ thân mật, xuề xòa như bạn bè cùng trang lứa để xóa nhòa khoảng cách thầy trò."
    ],
    "answer": 2,
    "explanation": "Uy tín chân chính của giáo viên hình thành từ sự thống nhất giữa năng lực chuyên môn vững vàng và phẩm chất nhân cách mẫu mực.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 157,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 8,
    "question": "Để rèn luyện và phát triển tư duy khoa học cho học sinh THCS trong quá trình dạy học, giáo viên cần ưu tiên thực hiện biện pháp sư phạm nào?",
    "options": [
      "Giảm bớt các bài tập đòi hỏi phân tích phức tạp để tránh gây căng thẳng cho hệ thần kinh của các em.",
      "Khuyến khích học sinh lập luận, tự chứng minh vấn đề và vận dụng tri thức giải quyết tình huống mới.",
      "Yêu cầu học sinh học thuộc lòng nguyên văn các định nghĩa trong sách giáo khoa để đảm bảo tính chính xác.",
      "Chỉ sử dụng các phương tiện trực quan sinh động vì tư duy của thiếu niên chưa có khả năng khái quát hóa."
    ],
    "answer": 1,
    "explanation": "Học sinh THCS có tư duy trừu tượng – logic phát triển mạnh, thích lập luận độc lập nên cần được rèn luyện qua phân tích, chứng minh và giải quyết vấn đề.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 158,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 9,
    "question": "Hiện tượng tâm lý dưới ngưỡng ý thức phản ánh trạng thái nội tại luôn ở tư thế sẵn sàng đón nhận, tiếp nhận một tác động nhất định, qua đó định hướng và ảnh hưởng trực tiếp đến tính linh hoạt cũng như tính ổn định của hoạt động gọi là gì?",
    "options": [
      "Bản năng.",
      "Tâm thế.",
      "Kỹ xảo.",
      "Thói quen."
    ],
    "answer": 1,
    "explanation": "Tâm thế (D.N. Uznadze) là trạng thái tâm lý tiềm ẩn dưới ngưỡng ý thức, biểu hiện sự sẵn sàng của chủ thể hướng tới một đối tượng hoặc phương thức hành động.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 159,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 10,
    "question": "Các nhà kỹ thuật thiết kế máy bay dựa trên mô phỏng hình dáng và cơ chế bay của các loài chim. Đây là ứng dụng cách sáng tạo nào trong tưởng tượng?",
    "options": [
      "Chắp ghép.",
      "Nhấn mạnh.",
      "Thay đổi kích thước.",
      "Loại suy."
    ],
    "answer": 3,
    "explanation": "Loại suy (tương tự hóa) là cách tạo ra hình ảnh mới dựa trên sự mô phỏng, bắt chước cấu tạo hoặc nguyên lý hoạt động có thật trong tự nhiên.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 160,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 11,
    "question": "Một học sinh rất chăm chỉ học tập nhưng luôn rơi vào trạng thái lo âu, căng thẳng tột độ trước mỗi kỳ thi vì sợ không đạt được danh hiệu học sinh giỏi để làm hài lòng cha mẹ. Hiện tượng này phản ánh điều gì?",
    "options": [
      "Học sinh bị chi phối bởi động cơ quan hệ xã hội nên chứa đựng xung đột nội tâm và căng thẳng tâm lý.",
      "Hoạt động học tập của học sinh đang diễn ra theo phương thức học ngẫu nhiên trong đời sống.",
      "Học sinh đang được thúc đẩy bởi động cơ hoàn thiện tri thức nên có tinh thần trách nhiệm rất cao.",
      "Học sinh thiếu năng lực tư duy logic nên không thể tự tin vào kết quả học tập của bản thân mình."
    ],
    "answer": 0,
    "explanation": "Học vì danh hiệu, điểm số để làm hài lòng cha mẹ thuộc động cơ quan hệ xã hội (bên ngoài), dễ tạo áp lực, xung đột nội tâm và lo âu.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 161,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 12,
    "question": "Một học sinh lớp 11 thường xuyên có thái độ tự cao, coi thường bạn bè xung quanh, nhưng đôi khi lại rơi vào trạng thái tự ti, phê phán gay gắt những khuyết điểm nhỏ của bản thân. Đặc điểm tự ý thức nào của học sinh THPT giải thích hiện tượng này?",
    "options": [
      "Học sinh THPT hoàn toàn phụ thuộc vào nhận xét của người khác nên không có tiêu chuẩn tự đánh giá.",
      "Sự phát triển tự ý thức ở lứa tuổi này diễn ra thụ động, thiếu tính độc lập trong phân tích bản thân.",
      "Học sinh THPT thường có xu hướng cường điệu hóa khi tự đánh giá ưu điểm hoặc nhược điểm của mình.",
      "Khả năng tự ý thức của học sinh THPT mới chỉ dừng lại ở việc nhận thức hình ảnh thể chất bên ngoài."
    ],
    "answer": 2,
    "explanation": "Tự ý thức của học sinh THPT phát triển mạnh nhưng dễ mang tính cực đoan, thổi phồng ưu điểm (tự cao) hoặc phóng đại khuyết điểm (tự ti).",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 162,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 13,
    "question": "Nhà sư phạm Đức Đictécvec từng nhận xét: \"Người thầy giáo tồi là người thầy giáo mang chân lý đến sẵn; còn người thầy giáo giỏi là người biết dạy học sinh đi tìm chân lý\". Nhận xét này nhấn mạnh đặc điểm nào của lao động sư phạm?",
    "options": [
      "Tính nghiêm túc không cho phép tạo ra thứ phẩm trong giáo dục.",
      "Tính khoa học và chính xác tuyệt đối của tri thức truyền đạt.",
      "Tính sáng tạo cao trong việc tổ chức hoạt động nhận thức cho học sinh.",
      "Tính kế tục và luận chứng chặt chẽ trong ngôn ngữ giảng dạy."
    ],
    "answer": 2,
    "explanation": "Lao động sư phạm đòi hỏi tính sáng tạo cao trong việc thiết kế tình huống, tổ chức và dẫn dắt học sinh tự lực chiếm lĩnh tri thức.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 163,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 14,
    "question": "Sự quên diễn ra theo quy luật nào?",
    "options": [
      "Tốc độ quên không đều, chỉ quên vào thời điểm đêm tối khi ngủ.",
      "Tốc độ quên không đều: ban đầu không quên, sau một thời gian dài mới bắt đầu quên nhanh.",
      "Tốc độ quên không đều: lúc đầu quên rất nhanh và nhiều, sau đó tốc độ quên giảm dần.",
      "Tốc độ quên diễn ra đều đặn theo từng giờ, tốc độ quên ở những người khác nhau là giống nhau."
    ],
    "answer": 2,
    "explanation": "Theo đường cong quên của Ebbinghaus, tốc độ quên không đều: ngay sau khi ghi nhớ quên rất nhanh và nhiều, về sau tốc độ quên giảm dần.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 164,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 15,
    "question": "Nét chủ yếu và mang tính quyết định nhất trong sự phát triển nhân cách của lứa tuổi học sinh THPT (đầu tuổi thanh niên) là gì?",
    "options": [
      "Sự nảy sinh cảm giác mình đã là người lớn và xu hướng chống đối người lớn.",
      "Sự hình thành thế giới quan hoàn chỉnh với tư cách một hệ thống quan điểm riêng.",
      "Sự chuyển biến hoạt động nhận thức từ tính không chủ định sang tính có chủ định.",
      "Sự phát triển mạnh mẽ nhưng mất cân đối giữa hệ xương và hệ cơ bắp trong cơ thể."
    ],
    "answer": 1,
    "explanation": "Sự hình thành thế giới quan khoa học hoàn chỉnh là nét cấu tạo tâm lý mới trung tâm và quyết định nhất trong nhân cách học sinh THPT.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 165,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 16,
    "question": "Để khơi dậy động cơ hoàn thiện tri thức cho học sinh trong dạy học, giáo viên nên áp dụng biện pháp sư phạm nào sau đây?",
    "options": [
      "Nhấn mạnh trách nhiệm phải đạt điểm cao để làm đẹp lòng cha mẹ và giữ vững danh dự của gia đình.",
      "Áp dụng chế độ thưởng vật chất và trừ điểm thi đua nghiêm ngặt đối với mọi bài kiểm tra trên lớp.",
      "Tổ chức các nhiệm vụ học tập mang tính khám phá, gắn với thực tiễn để kích thích hứng thú nhận thức.",
      "Công khai bảng xếp hạng điểm số hàng tuần để tạo áp lực cạnh tranh giữa các thành viên trong lớp."
    ],
    "answer": 2,
    "explanation": "Động cơ hoàn thiện tri thức bắt nguồn từ nhu cầu hiểu biết và hứng thú nội tại đối với nội dung tri thức và hoạt động khám phá.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 166,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 17,
    "question": "Tổ hợp những thuộc tính tâm lý độc đáo của cá nhân phù hợp với yêu cầu của một hoạt động nhất định và đảm bảo cho hoạt động đó đạt kết quả được gọi là gì?",
    "options": [
      "Năng khiếu.",
      "Thiên tài.",
      "Tài năng.",
      "Năng lực."
    ],
    "answer": 3,
    "explanation": "Đây là định nghĩa chuẩn của Năng lực trong tâm lý học đại cương.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 167,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 18,
    "question": "Hiện tượng người mẹ vừa giận vừa thương khi con mắc lỗi thể hiện quy luật nào của tình cảm?",
    "options": [
      "Quy luật pha trộn.",
      "Quy luật di chuyển.",
      "Quy luật thích ứng.",
      "Quy luật lây lan."
    ],
    "answer": 0,
    "explanation": "Quy luật pha trộn cho phép hai tình cảm đối cực nhau (giận và thương) cùng tồn tại đồng thời ở một chủ thể đối với cùng một đối tượng.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 168,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 19,
    "question": "Trạng thái cảm xúc có cường độ rất mạnh, xảy ra trong thời gian ngắn và làm con người không làm chủ được bản thân gọi là gì?",
    "options": [
      "Xúc động.",
      "Tình cảm.",
      "Stress.",
      "Tâm trạng."
    ],
    "answer": 0,
    "explanation": "Xúc động là dạng xúc cảm có cường độ rất mạnh, diễn ra trong thời gian ngắn, khiến con người mất khả năng tự chủ tạm thời.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 169,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 20,
    "question": "Thao tác tư duy nào dùng trí óc để gạt bỏ những mặt, thuộc tính thứ yếu và chỉ giữ lại thuộc tính bản chất?",
    "options": [
      "Phân tích.",
      "So sánh.",
      "Khái quát hóa.",
      "Trừu tượng hóa."
    ],
    "answer": 3,
    "explanation": "Trừu tượng hóa là thao tác tách bỏ các thuộc tính thứ yếu, không cần thiết để chỉ giữ lại thuộc tính bản chất phục vụ cho tư duy.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 170,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 21,
    "question": "Theo quan điểm sư phạm, loại động cơ học tập nào được đánh giá là tối ưu và không chứa đựng xung đột nội tâm?",
    "options": [
      "Động cơ hoàn thiện tri thức xuất phát từ lòng khao khát mở rộng hiểu biết và say mê nhiệm vụ học tập.",
      "Động cơ hiếu danh nhằm khẳng định vị thế vượt trội và sự khâm phục của bạn bè cùng trang lứa.",
      "Động cơ quan hệ xã hội xuất phát từ mong muốn nhận được phần thưởng hoặc lời khen từ cha mẹ.",
      "Động cơ tránh né hình phạt và áp lực thi đua từ quy định kỷ luật của nhà trường và tập thể lớp."
    ],
    "answer": 0,
    "explanation": "Động cơ hoàn thiện tri thức gắn trực tiếp với mục đích chiếm lĩnh tri thức nên mang tính tự giác cao và không gây xung đột nội tâm.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 171,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 22,
    "question": "Thái độ đặc biệt của cá nhân đối với đối tượng vừa có ý nghĩa đối với cuộc sống vừa có khả năng mang lại khoái cảm gọi là gì?",
    "options": [
      "Thế giới quan.",
      "Nhu cầu.",
      "Lí tưởng.",
      "Hứng thú."
    ],
    "answer": 3,
    "explanation": "Định nghĩa chuẩn của Hứng thú trong cấu trúc xu hướng nhân cách.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 172,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 23,
    "question": "Một học sinh rất thích học môn Toán, thường xuyên chủ động tìm kiếm các bài toán khó để giải và luôn cảm thấy sung sướng, hào hứng mỗi khi tìm ra đáp án. Yếu tố thuộc xu hướng nhân cách nào đóng vai trò chính trong hành vi của học sinh này?",
    "options": [
      "Lý tưởng sống.",
      "Thế giới quan.",
      "Hứng thú.",
      "Nhu cầu vật chất."
    ],
    "answer": 2,
    "explanation": "Sự yêu thích, chủ động tìm tòi và cảm giác hào hứng, sung sướng khi giải toán thể hiện rõ nét hứng thú nhận thức.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 173,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 24,
    "question": "Tư duy chỉ nảy sinh khi con người gặp phải hoàn cảnh nào?",
    "options": [
      "Tình huống (hoàn cảnh) có vấn đề.",
      "Khi con người thực hiện các hoạt động quen thuộc, lặp đi lặp lại theo thói quen hằng ngày.",
      "Khi xuất hiện các kích thích mới lạ tác động trực tiếp vượt qua ngưỡng cảm giác.",
      "Hoàn cảnh đòi hỏi phải tái hiện lại các kinh nghiệm, biểu tượng cũ đã được lưu giữ trong trí nhớ."
    ],
    "answer": 0,
    "explanation": "Tư duy chỉ nảy sinh khi xuất hiện tình huống có vấn đề — hoàn cảnh chứa mâu thuẫn mà vốn kinh nghiệm cũ không giải quyết ngay được.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 174,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 25,
    "question": "Quá trình tác động qua lại giữa các hệ thống làm để lại dấu vết ở cả hệ thống tác động và hệ thống chịu tác động được gọi là gì?",
    "options": [
      "Phản ánh.",
      "Tư duy.",
      "Cảm giác.",
      "Tri giác."
    ],
    "answer": 0,
    "explanation": "Phản ánh là thuộc tính chung của vật chất, biểu hiện ở sự tác động qua lại giữa các hệ thống và để lại dấu vết ở cả hai phía.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 175,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 26,
    "question": "Kiểu khí chất nào có đặc điểm trầm tĩnh, nhẫn nại, làm việc chắc chắn, khó thích nghi ngay với môi trường mới?",
    "options": [
      "Bình thản.",
      "Nóng nảy.",
      "Ưu tư.",
      "Hăng hái."
    ],
    "answer": 0,
    "explanation": "Người khí chất bình thản (kiểu thần kinh mạnh, cân bằng, không linh hoạt) thường trầm tĩnh, kiên trì, chắc chắn nhưng thích nghi chậm.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 176,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 27,
    "question": "Một giáo viên có kiến thức chuyên môn rất uyên thâm nhưng bài giảng thường khô khan, khó hiểu vì thầy chỉ đọc lại nguyên văn tài liệu chuyên ngành mà không biết điều chỉnh cho phù hợp với trình độ học sinh. Giáo viên này đang hạn chế ở năng lực nào?",
    "options": [
      "Năng lực vạch dự án phát triển nhân cách.",
      "Năng lực chế biến tài liệu học tập.",
      "Năng lực tổ chức các hoạt động xã hội.",
      "Năng lực hiểu biết tri thức chuyên môn."
    ],
    "answer": 1,
    "explanation": "Năng lực chế biến tài liệu học tập là khả năng gia công kiến thức khoa học thành bài giảng vừa sức, sinh động và dễ hiểu với học sinh.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 177,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 28,
    "question": "Quy luật tình cảm nào thể hiện qua câu tục ngữ \"Gần thường xa thương\"?",
    "options": [
      "Quy luật tương phản.",
      "Quy luật pha trộn.",
      "Quy luật thích ứng.",
      "Quy luật lây lan."
    ],
    "answer": 2,
    "explanation": "Quy luật thích ứng: tình cảm lặp lại đơn điệu dễ bị lắng xuống (gần thường), còn khi xa cách cảm xúc lại trỗi dậy mạnh hơn (xa thương).",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 178,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 29,
    "question": "Một học sinh lớp 8 hiểu rõ định nghĩa khoa học về lớp thú, nhưng trong bài kiểm tra vẫn xếp cá voi vào nhóm loài cá. Hiện tượng này phản ánh đặc điểm nào của tư duy lứa tuổi thiếu niên?",
    "options": [
      "Tính phê phán của tư duy phát triển quá mức khiến học sinh phủ nhận các quy luật phân loại khoa học.",
      "Các em nắm được dấu hiệu bản chất của khái niệm nhưng chưa biết phân biệt trong mọi trường hợp cụ thể.",
      "Tư duy hình tượng cụ thể đã biến mất hoàn toàn, nhường chỗ cho tư duy trừu tượng thuần túy.",
      "Trí nhớ máy móc chiếm ưu thế tuyệt đối nên học sinh chỉ ghi nhớ tên gọi bề ngoài của sự vật."
    ],
    "answer": 1,
    "explanation": "Tư duy trừu tượng của thiếu niên đang hình thành nên đôi khi vẫn bị chi phối bởi dấu hiệu trực quan bề ngoài (cá voi sống dưới nước, giống cá).",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 179,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 30,
    "question": "Nguồn gốc của hiện tượng tâm lí người là:",
    "options": [
      "điều kiện địa lí tự nhiên, trong đó các mối quan hệ tự nhiên là cái quyết định.",
      "thế giới khách quan, trong đó các mối quan hệ xã hội là cái quyết định.",
      "sản phẩm tinh thần thuần túy do bộ não tự tiết ra, trong đó bộ não là cái quyết định.",
      "trạng thái sinh lí di truyền của hệ thần kinh, trong đó các mối quan hệ di truyền là cái quyết định."
    ],
    "answer": 1,
    "explanation": "Tâm lí người có nguồn gốc từ thế giới khách quan, trong đó các mối quan hệ xã hội – lịch sử giữ vai trò quyết định bản chất.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 180,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 31,
    "question": "Những thái độ cảm xúc ổn định của con người đối với hiện thực, phản ánh ý nghĩa của chúng trong mối liên hệ với nhu cầu và động cơ của họ, là định nghĩa của:",
    "options": [
      "Xúc động.",
      "Tâm trạng.",
      "Xúc cảm.",
      "Tình cảm."
    ],
    "answer": 3,
    "explanation": "Tình cảm là những thái độ cảm xúc mang tính ổn định, khái quát và bền vững của con người đối với hiện thực.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 181,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 32,
    "question": "Nhằm hạn chế tác động tiêu cực từ các nhóm, hội tự phát ngoài nhà trường đối với học sinh THPT, nhà trường và giáo viên cần thực hiện giải pháp nào sau đây?",
    "options": [
      "Tổ chức các hoạt động tập thể trong nhà trường phong phú, sinh động để thu hút tính tích cực của các em.",
      "Yêu cầu phụ huynh giám sát toàn bộ thời gian rảnh rỗi của học sinh tại nhà sau giờ học chính khóa.",
      "Chia tách các nhóm bạn thân trong lớp thành nhiều tổ khác nhau để phá vỡ sự liên kết giữa các em.",
      "Ban hành nội quy cấm học sinh tham gia bất kỳ hoạt động giao lưu nào ngoài phạm vi lớp học."
    ],
    "answer": 0,
    "explanation": "Tạo sân chơi và hoạt động tập thể lành mạnh đáp ứng nhu cầu giao lưu, khẳng định mình của học sinh THPT, hạn chế sức hút của nhóm tự phát.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 182,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 33,
    "question": "Để giúp người học nâng cao tinh thần tự giác và phát triển năng lực tự ý thức trong quá trình học tập, phương pháp nào sau đây là phù hợp nhất?",
    "options": [
      "Yêu cầu người học ghi nhớ máy móc các đáp án mẫu mà không cần phân tích bản chất logic.",
      "Hạn chế việc cho người học tự phân tích những lỗi sai mà mình đã gặp phải trong quá trình làm bài.",
      "Duy trì thói quen học tập phụ thuộc hoàn toàn vào sự nhắc nhở, thúc ép từ người khác.",
      "Khuyến khích người học tự nhận thức, tự đánh giá và tự điều chỉnh hành vi, kết quả học tập của bản thân."
    ],
    "answer": 3,
    "explanation": "Tự ý thức và tính tự giác phát triển thông qua việc người học tự soi chiếu, tự đánh giá và tự điều chỉnh quá trình học tập của mình.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 183,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 34,
    "question": "Đặc điểm lao động nào phân biệt rõ nhất nghề thầy giáo với các nghề khác cũng có đối tượng quan hệ trực tiếp là con người (như bác sĩ, hướng dẫn viên du lịch)?",
    "options": [
      "Công cụ lao động chủ yếu của người thầy giáo chính là nhân cách hoàn thiện của bản thân họ.",
      "Sản phẩm lao động của người thầy giáo có thể nhìn thấy và đánh giá kết quả ngay lập tức.",
      "Công cụ lao động chủ yếu của người thầy giáo là hệ thống phương tiện kỹ thuật hiện đại.",
      "Lao động của người thầy giáo chỉ giới hạn nghiêm ngặt trong không gian lớp học và giờ hành chính."
    ],
    "answer": 0,
    "explanation": "Người giáo viên dùng chính nhân cách, phẩm chất và lối sống mẫu mực của bản thân làm công cụ chủ yếu để giáo dục nhân cách học sinh.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 184,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 35,
    "question": "Theo C. Mác, điểm khác nhau cơ bản nhất giữa con người và con vật là gì?",
    "options": [
      "Con người có hệ thần kinh tiến hóa hơn.",
      "Con người có xúc cảm, tình cảm.",
      "Con người có cơ quan thị giác tinh vi hơn.",
      "Con người là một chủ thể có ý thức."
    ],
    "answer": 3,
    "explanation": "Ý thức (gắn với lao động xã hội và ngôn ngữ) là đặc trưng bản chất phân biệt con người với thế giới động vật.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 185,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 36,
    "question": "Khả năng nhận thức cao nhất chỉ có ở con người, giúp con người hiểu được các tri thức đã tiếp thu và được phản ánh thông qua ngôn ngữ là gì?",
    "options": [
      "Bản năng.",
      "Vô thức.",
      "Ý thức.",
      "Tiềm thức."
    ],
    "answer": 2,
    "explanation": "Ý thức là hình thức phản ánh tâm lý cao nhất chỉ có ở con người, gắn liền với ngôn ngữ.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 186,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 37,
    "question": "Nhiều học sinh lớp 12 chỉ tập trung học thật giỏi các môn thuộc tổ hợp xét tuyển đại học và tỏ ra thờ ơ, bỏ bê các môn học còn lại. Nguyên nhân tâm lý trực tiếp dẫn đến hiện tượng \"học lệch\" này là gì?",
    "options": [
      "Hứng thú học tập của học sinh THPT mang tính lựa chọn cao và gắn liền với khuynh hướng nghề nghiệp.",
      "Năng lực chú ý có chủ định và khả năng phân phối chú ý của học sinh THPT bị suy giảm đáng kể.",
      "Nội dung chương trình các môn học ngoài tổ hợp xét tuyển không có tính khoa học và thực tiễn.",
      "Sự phát triển trí tuệ của học sinh THPT không cho phép các em tiếp thu nhiều lĩnh vực tri thức cùng lúc."
    ],
    "answer": 0,
    "explanation": "Học sinh cuối cấp THPT có hứng thú nhận thức phân hóa rõ rệt theo định hướng chọn ngành, chọn nghề đại học.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 187,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 38,
    "question": "Trong công tác giáo dục đạo đức cho học sinh phổ thông, để chuyển hóa \"tri thức đạo đức\" thành \"niềm tin đạo đức\" vững chắc, biện pháp cốt lõi nhất mà giáo viên cần tổ chức là gì?",
    "options": [
      "Đưa ra các hình thức kỷ luật nghiêm khắc đối với những học sinh chưa nắm vững lý thuyết về chuẩn mực đạo đức.",
      "Tổ chức cho học sinh trực tiếp trải nghiệm và thực hành các chuẩn mực đạo đức trong hoạt động thực tiễn.",
      "Tăng cường các bài giảng lý thuyết đạo đức kết hợp với việc kiểm tra, đánh giá bằng hình thức trắc nghiệm.",
      "Tổ chức cho học sinh chép lại và học thuộc lòng các quy tắc ứng xử văn minh trong nhà trường."
    ],
    "answer": 1,
    "explanation": "Chỉ thông qua trải nghiệm và thực hành trong hoạt động thực tiễn, tri thức đạo đức mới chuyển hóa thành niềm tin đạo đức bền vững.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 188,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 39,
    "question": "Ngưỡng cảm giác là gì?",
    "options": [
      "Khả năng phản ánh trọn vẹn các thuộc tính bề ngoài của sự vật, hiện tượng khi chúng tác động trực tiếp vào giác quan.",
      "Mức độ biến đổi của quá trình nhận thức khi xuất hiện các kích thích mới lạ từ môi trường xung quanh.",
      "Giới hạn của cường độ mà ở đó kích thích gây ra được cảm giác.",
      "Khả năng duy trì sự tập trung chú ý lâu dài vào một hay một số đối tượng của hoạt động."
    ],
    "answer": 2,
    "explanation": "Ngưỡng cảm giác là giới hạn cường độ kích thích mà ở đó kích thích gây ra được cảm giác (ngưỡng dưới và ngưỡng trên).",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 189,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 40,
    "question": "Loại trí nhớ phản ánh các ý nghĩ, tư tưởng của con người và gắn liền với hệ thống tín hiệu thứ hai là gì?",
    "options": [
      "Trí nhớ hình ảnh.",
      "Trí nhớ cảm xúc.",
      "Trí nhớ từ ngữ - logic.",
      "Trí nhớ vận động."
    ],
    "answer": 2,
    "explanation": "Trí nhớ từ ngữ - logic ghi giữ và tái hiện các ý nghĩ, khái niệm, tư tưởng gắn liền với ngôn ngữ (hệ thống tín hiệu thứ hai).",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 190,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 41,
    "question": "Khi viết bảng việc giáo viên sử dụng màu sắc khác biệt để gạch chân các từ khóa là ứng dụng quy luật tri giác nào?",
    "options": [
      "Quy luật tính lựa chọn của tri giác.",
      "Quy luật tổng giác.",
      "Quy luật ảo ảnh.",
      "Quy luật tính ổn định của tri giác."
    ],
    "answer": 0,
    "explanation": "Dùng màu sắc và gạch chân giúp tách từ khóa (đối tượng tri giác) nổi bật lên khỏi nền bảng (bối cảnh).",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 191,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 42,
    "question": "Khả năng cùng một lúc chú ý đầy đủ đến nhiều đối tượng hay nhiều hoạt động khác nhau một cách có chủ định là thuộc tính nào?",
    "options": [
      "Sự di chuyển chú ý.",
      "Sự bền vững chú ý.",
      "Sức tập trung chú ý.",
      "Sự phân phối chú ý."
    ],
    "answer": 3,
    "explanation": "Sự phân phối chú ý là khả năng hướng ý thức đồng thời vào nhiều đối tượng hoặc nhiều hoạt động khác nhau một cách có chủ định.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 192,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 43,
    "question": "Sự tri giác sai lệch về sự vật hiện tượng một cách khách quan trong những điều kiện nhất định gọi là hiện tượng gì?",
    "options": [
      "Ảo ảnh tri giác.",
      "Tính lựa chọn của tri giác.",
      "Tổng giác.",
      "Tính có ý nghĩa của tri giác."
    ],
    "answer": 0,
    "explanation": "Ảo ảnh tri giác là sự phản ánh sai lệch một cách khách quan về đối tượng do các điều kiện tác động nhất định.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 193,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 44,
    "question": "Trong tiết sinh hoạt lớp ở bậc THCS, khi một học sinh vi phạm nội quy, giáo viên cần đặc biệt lưu ý điều gì về tâm lý lứa tuổi của các em?",
    "options": [
      "Giao toàn bộ quyền quyết định hình thức kỷ luật cho ban cán sự lớp để đề cao tính tự quản của thiếu niên.",
      "Tránh dùng những lời lẽ xúc phạm danh dự trước tập thể hoặc để tập thể tẩy chay, cô lập cá nhân em đó.",
      "Yêu cầu cả lớp lên án gay gắt hành vi của bạn để tạo áp lực tâm lý giúp em đó nhanh chóng sửa chữa.",
      "Chuyển ngay học sinh vi phạm sang lớp khác để tránh làm ảnh hưởng xấu đến phong trào thi đua chung."
    ],
    "answer": 1,
    "explanation": "Thiếu niên có lòng tự trọng cao và rất nhạy cảm với sự đánh giá của bạn bè; phê bình xúc phạm trước lớp dễ gây tổn thương tâm lý nặng nề.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 194,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 45,
    "question": "Cách sáng tạo hình ảnh mới trong tưởng tượng bằng cách kết hợp các bộ phận của nhiều sự vật lại mà các bộ phận vẫn giữ nguyên gọi là gì?",
    "options": [
      "Điển hình hóa.",
      "Chắp ghép.",
      "Liên hợp.",
      "Loại suy."
    ],
    "answer": 1,
    "explanation": "Chắp ghép là cách ghép các bộ phận của nhiều sự vật khác nhau thành hình ảnh mới mà các bộ phận đó vẫn giữ nguyên đặc điểm ban đầu.",
    "source": "Bo_45_Cau_Hoi_Trac_Nghiem_Tam_Ly_Hoc_v2.docx",
    "id": 195,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 1,
    "question": "Chức năng cơ bản của tâm lí đối với hoạt động của con người là gì?",
    "options": [
      "Giúp cơ thể tự động phản ứng không thông qua bộ não.",
      "Thay thế hoàn toàn cho các phản xạ không điều kiện.",
      "Định hướng, điều khiển và điều chỉnh hoạt động.",
      "Triệt tiêu các rung cảm và cảm xúc cá nhân."
    ],
    "answer": 2,
    "explanation": "Tâm lí giúp con người xác định mục đích, động cơ (định hướng), lập kế hoạch và thực hiện hành động (điều khiển), đồng thời kiểm tra, uốn nắn hành vi cho phù hợp với thực tiễn và mục tiêu đề ra (điều chỉnh).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 196,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 2,
    "question": "Chủ nghĩa duy vật biện chứng khẳng định bản chất tâm lí người là gì?",
    "options": [
      "Sự bộc lộ các bản năng sinh học bẩm sinh của bộ não.",
      "Sản phẩm tinh thần thuần túy do bộ não tự tiết ra.",
      "Sự tái hiện thụ động thế giới vật chất vào các giác quan.",
      "Sự phản ánh hiện thực khách quan vào não người thông qua chủ thể."
    ],
    "answer": 3,
    "explanation": "Tâm lí người không phải do não tự tiết ra mà là hình ảnh chủ quan của thế giới khách quan; nó có nguồn gốc từ hiện thực khách quan, được phản ánh thông qua lăng kính chủ quan (kinh nghiệm, nhu cầu, thái độ) của mỗi cá nhân.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 197,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 3,
    "question": "Điểm khác biệt căn bản của phản ánh tâm lí người so với các loại phản ánh khác là gì?",
    "options": [
      "Mang tính chủ thể, tạo ra hình ảnh tâm lí sinh động và sáng tạo.",
      "Chỉ xuất hiện khi có tác động trực tiếp của hệ thống tín hiệu thứ nhất.",
      "Luôn để lại dấu vết vật lí rõ ràng trên bề mặt cơ quan tác động.",
      "Diễn ra một cách máy móc theo đúng quy luật cơ học."
    ],
    "answer": 0,
    "explanation": "Khác với phản ánh cơ học, vật lí hay sinh học đơn thuần, phản ánh tâm lí người mang đậm màu sắc cá nhân (tính chủ thể), biến đổi linh hoạt và có khả năng sáng tạo cái mới.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 198,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 4,
    "question": "Hiện tượng tâm lí mang tính tương đối ổn định, khó hình thành và khó mất đi, đặc trưng cho cá nhân gọi là gì?",
    "options": [
      "Quá trình tâm lí.",
      "Thuộc tính tâm lí.",
      "Xúc cảm tâm lí.",
      "Trạng thái tâm lí."
    ],
    "answer": 1,
    "explanation": "Các hiện tượng tâm lí chia thành 3 loại: Quá trình tâm lí (diễn biến ngắn, có mở đầu - diễn biến - kết thúc), Trạng thái tâm lí (đi kèm hoạt động, kéo dài hơn quá trình), và Thuộc tính tâm lí (ổn định, bền vững, tạo nên nét riêng của nhân cách như xu hướng, tính cách, khí chất, năng lực).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 199,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 5,
    "question": "Vô thức là hiện tượng tâm lí ở tầng bậc nào dưới đây?",
    "options": [
      "Tầng bậc chưa ý thức, nơi mà ý thức không thực hiện chức năng của mình.",
      "Tầng bậc ý thức nhóm và ý thức tập thể, nơi mà ý thức thực hiện chức năng của mình.",
      "Tầng bậc mà ở đó ý thức đang hoạt động căng thẳng.",
      "Tầng bậc cao nhất của tự ý thức, nơi mà ý thức thực hiện chức năng của mình."
    ],
    "answer": 0,
    "explanation": "Vô thức là những hiện tượng tâm lí tham gia điều khiển hành vi con người ở tầng bậc chưa có sự tham gia của ý thức (bản năng, thói quen tự động hóa, giấc mơ, lỡ lời...).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 200,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 6,
    "question": "Hiện tượng một người say rượu nói năng linh tinh, không kiểm soát được hành vi và lời nói của mình phản ánh hiện tượng tâm lí ở cấp độ nào?",
    "options": [
      "Cấp độ tự ý thức.",
      "Cấp độ chưa ý thức.",
      "Cấp độ ý thức nhóm.",
      "Cấp độ ý thức tập thể."
    ],
    "answer": 1,
    "explanation": "Khi say rượu, vỏ não bị ức chế nên ý thức mất khả năng kiểm soát và điều chỉnh hành vi, lời nói. Đây là biểu hiện của cấp độ chưa ý thức (vô thức).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 201,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 7,
    "question": "Khi đang đi trên đường, người tham gia giao thông đột ngột chú ý đến tiếng còi hú dồn dập của xe chữa cháy phát ra từ phía sau. Đây là ví dụ về loại chú ý nào?",
    "options": [
      "Chú ý trước khi có chủ định.",
      "Chú ý không chủ định.",
      "Chú ý sau khi có chủ định.",
      "Chú ý có chủ định."
    ],
    "answer": 1,
    "explanation": "Chú ý không chủ định là loại chú ý không có mục đích tự giác, không cần sự nỗ lực của ý chí mà nảy sinh do tác động đột ngột, cường độ mạnh hoặc mới lạ của kích thích bên ngoài (tiếng còi hú).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 202,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 8,
    "question": "Khả năng duy trì chú ý lâu dài vào một hay một số đối tượng của hoạt động thể hiện thuộc tính nào của chú ý?",
    "options": [
      "Sự di chuyển chú ý.",
      "Sự phân phối chú ý.",
      "Sự bền vững của chú ý.",
      "Sức tập trung của chú ý."
    ],
    "answer": 2,
    "explanation": "Sự bền vững của chú ý là khả năng duy trì lâu dài chú ý vào một hay một số đối tượng nhất định trong suốt quá trình hoạt động.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 203,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 9,
    "question": "Cảm giác là quá trình tâm lí phản ánh...",
    "options": [
      "riêng lẻ từng thuộc tính của sự vật hiện tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
      "riêng lẻ các thuộc tính bản chất của đối tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
      "riêng lẻ các thuộc tính tâm lí thể hiện thái độ đối với hiện thực khách quan.",
      "riêng lẻ các thuộc tính bản chất bên trong của đối tượng khi chúng đang trực tiếp tác động vào các giác quan của ta."
    ],
    "answer": 0,
    "explanation": "Cảm giác là mức độ thấp nhất của nhận thức cảm tính, chỉ phản ánh từng thuộc tính bề ngoài riêng lẻ (màu sắc, âm thanh, mùi vị...) khi sự vật đang trực tiếp tác động vào giác quan.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 204,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 10,
    "question": "Tri giác là quá trình tâm lí phản ánh một cách...",
    "options": [
      "trọn vẹn từng thuộc tính của sự vật hiện tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
      "trọn vẹn các thuộc tính của sự vật, hiện tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
      "trọn vẹn các thuộc tính bản chất của đối tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
      "trọn vẹn các thuộc tính bản chất thể hiện thái độ đối với hiện thực khách quan."
    ],
    "answer": 1,
    "explanation": "Khác với cảm giác (phản ánh riêng lẻ), tri giác phản ánh một cách trọn vẹn tất cả các thuộc tính bề ngoài của sự vật, hiện tượng, tạo nên một hình ảnh hoàn chỉnh về sự vật.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 205,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 11,
    "question": "Sau khi ăn kẹo ngọt xong rồi ăn quả đu đủ, ta cảm thấy đu đủ bớt ngọt hơn so với bình thường. Hiện tượng này biểu hiện quy luật nào của cảm giác?",
    "options": [
      "Quy luật tương phản.",
      "Quy luật ngưỡng cảm giác phía dưới.",
      "Quy luật về sự tác động qua lại giữa các giác quan.",
      "Quy luật di chuyển cảm giác."
    ],
    "answer": 0,
    "explanation": "Quy luật tương phản (tương phản nối tiếp) là sự thay đổi cường độ hoặc chất lượng của cảm giác dưới ảnh hưởng của một kích thích cùng loại diễn ra trước đó. Vị ngọt gắt của kẹo làm giảm cảm nhận vị ngọt của đu đủ ăn ngay sau đó.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 206,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 12,
    "question": "Câu thơ “Người buồn cảnh có vui đâu bao giờ” biểu hiện quy luật nào của tri giác?",
    "options": [
      "Quy luật tính ổn định.",
      "Quy luật tính đối tượng.",
      "Quy luật ảo ảnh.",
      "Quy luật tổng giác."
    ],
    "answer": 3,
    "explanation": "Quy luật tổng giác khẳng định tri giác không chỉ phụ thuộc vào vật kích thích mà còn phụ thuộc vào nội dung đời sống tâm lí của chủ thể (tâm trạng, kinh nghiệm, hứng thú). Tâm trạng buồn khiến con người nhìn cảnh vật cũng nhuốm màu u buồn.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 207,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 13,
    "question": "Tư duy là một quá trình tâm lí phản ánh yếu tố nào?",
    "options": [
      "Các thuộc tính bản chất, các hình ảnh trực quan về thế giới khách quan đã trải qua trong quá khứ.",
      "Các thuộc tính bản chất, các trạng thái cảm xúc của chủ thể khi phản ánh sự vật hiện tượng.",
      "Các thuộc tính riêng lẻ, những mối liên hệ và quan hệ bề ngoài thể hiện bản chất của sự vật hiện tượng.",
      "Các thuộc tính bản chất, những mối liên hệ và quan hệ bên trong có tính quy luật của sự vật hiện tượng."
    ],
    "answer": 3,
    "explanation": "Tư duy thuộc giai đoạn nhận thức lí tính, vượt qua giới hạn trực quan bề ngoài để nắm bắt bản chất và các mối liên hệ mang tính quy luật bên trong sự vật mà cảm giác, tri giác không nhận biết được.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 208,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 14,
    "question": "Thao tác tư duy nào dùng trí óc để phân chia đối tượng nhận thức thành các bộ phận, thuộc tính để nghiên cứu sâu hơn?",
    "options": [
      "Tổng hợp.",
      "Khái quát hóa.",
      "Phân tích.",
      "So sánh."
    ],
    "answer": 2,
    "explanation": "Phân tích là thao tác dùng trí óc để tách đối tượng nhận thức thành các bộ phận, các mặt, các thuộc tính khác nhau nhằm xem xét chúng một cách sâu sắc và chi tiết hơn.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 209,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 15,
    "question": "Loại tưởng tượng tạo ra những hình ảnh mới một cách độc lập, có giá trị cao đối với xã hội và chưa từng có trước đó là...",
    "options": [
      "Tưởng tượng sáng tạo.",
      "Tưởng tượng tích cực.",
      "Tưởng tượng tái tạo.",
      "Tưởng tượng tiêu cực."
    ],
    "answer": 0,
    "explanation": "Tưởng tượng sáng tạo là quá trình xây dựng nên những hình ảnh hoàn toàn mới mẻ, độc lập, có giá trị đối với cá nhân và xã hội (ví dụ: sáng chế kỹ thuật, sáng tác nghệ thuật).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 210,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 16,
    "question": "Hiện tượng một người không thể tự nhớ lại đối tượng, nhưng khi trực tiếp tri giác lại đối tượng đó thì mới nhận ra là mức độ quên nào?",
    "options": [
      "Quên cục bộ.",
      "Quên hoàn toàn.",
      "Quên vĩnh viễn.",
      "Quên do tổn thương não."
    ],
    "answer": 0,
    "explanation": "Quên có 3 mức độ: Quên hoàn toàn (không nhớ lại, cũng không nhận lại được), Quên cục bộ (không nhớ lại được nhưng nhận lại được khi gặp lại đối tượng), và Quên tạm thời (trong một lúc nhất định không nhớ ra, sau đó lại nhớ được).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 211,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 17,
    "question": "Tình cảm được hình thành từ yếu tố nào?",
    "options": [
      "Các cảm giác đơn lẻ.",
      "Các phản xạ không điều kiện.",
      "Các hành động tư duy.",
      "Các xúc cảm cùng loại."
    ],
    "answer": 3,
    "explanation": "Tình cảm được hình thành do quá trình tổng hợp hóa, động hình hóa và khái quát hóa các xúc cảm cùng loại mà tạo thành.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 212,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 18,
    "question": "Đặc điểm nào của tình cảm biểu hiện qua việc phản ánh chính xác nội tâm thực sự của con người, ngay cả khi người đó cố che giấu?",
    "options": [
      "Tính nhận thức.",
      "Tính chân thực.",
      "Tính ổn định.",
      "Tính đối cực."
    ],
    "answer": 1,
    "explanation": "Tính chân thực của tình cảm thể hiện ở chỗ tình cảm phản ánh chính xác nội tâm thực sự của con người, dù người đó có cố tình ngụy trang hay che giấu bằng hành vi, lời nói giả tạo bên ngoài.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 213,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 19,
    "question": "Câu tục ngữ “Một con ngựa đau cả tàu bỏ cỏ” phản ánh quy luật nào của đời sống tình cảm?",
    "options": [
      "Quy luật tương phản.",
      "Quy luật lây lan.",
      "Quy luật di chuyển.",
      "Quy luật thích ứng."
    ],
    "answer": 1,
    "explanation": "Quy luật lây lan cho thấy xúc cảm, tình cảm của người này có thể truyền sang người khác (vui lây, buồn lây, đồng cảm). Câu tục ngữ thể hiện sự cảm thông, sẻ chia sâu sắc trong tập thể.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 214,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 20,
    "question": "Câu thành ngữ “Giận cá chém thớt” là biểu hiện của quy luật tình cảm nào?",
    "options": [
      "Quy luật lây lan.",
      "Quy luật di chuyển.",
      "Quy luật thích ứng.",
      "Quy luật pha trộn."
    ],
    "answer": 1,
    "explanation": "Quy luật di chuyển là hiện tượng xúc cảm, tình cảm có thể di chuyển từ đối tượng này sang một đối tượng khác có liên quan hoặc không liên quan (giận người này nhưng lại trút giận sang người hoặc vật khác).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 215,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 21,
    "question": "Khái niệm nhân cách được hiểu là gì?",
    "options": [
      "Tổ hợp các đặc điểm sinh học bẩm sinh và các đặc điểm xã hội của con người.",
      "Toàn bộ các phản ứng sinh lí của bộ não và hệ thần kinh của con người trước môi trường.",
      "Tổ hợp những đặc điểm, thuộc tính tâm lí, biểu hiện bản sắc và giá trị xã hội của con người.",
      "Toàn bộ trạng thái tâm lí và thuộc tính tâm lí diễn ra trong cuộc sống hàng ngày."
    ],
    "answer": 2,
    "explanation": "Nhân cách không phải là tổng số các đặc điểm sinh học mà là tổ hợp những đặc điểm, thuộc tính tâm lí ổn định của cá nhân, quy định giá trị xã hội và hành vi xã hội của người đó.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 216,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 22,
    "question": "Nhu cầu của con người là gì?",
    "options": [
      "Hệ thống các phản ứng bản năng mang tính di truyền giúp cơ thể thích ứng với môi trường.",
      "Những đòi hỏi tất yếu mà con người thấy cần được thỏa mãn để tồn tại và phát triển.",
      "Những rung động diễn ra trong thời gian ngắn, phản ánh những sự kiện có liên quan đến cuộc sống cá nhân.",
      "Tổ hợp những thuộc tính tâm lý độc đáo của cá nhân phù hợp với yêu cầu của một hoạt động nhất định."
    ],
    "answer": 1,
    "explanation": "Nhu cầu là sự đòi hỏi tất yếu (về vật chất hoặc tinh thần) mà con người cảm thấy cần được đáp ứng để duy trì sự tồn tại và phát triển của bản thân.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 217,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 23,
    "question": "Hệ thống các quan điểm về tự nhiên, xã hội và bản thân, xác định phương châm hành động của con người gọi là gì?",
    "options": [
      "Lí tưởng.",
      "Khí chất.",
      "Tính cách.",
      "Thế giới quan."
    ],
    "answer": 3,
    "explanation": "Thế giới quan là hệ thống các quan điểm của con người về tự nhiên, xã hội và bản thân, giữ vai trò định hướng nhận thức và xác định phương châm hành động của cá nhân.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 218,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 24,
    "question": "Kiểu khí chất nào có đặc điểm phản ứng nhanh, hoạt bát, dễ thích nghi nhưng tình cảm thiếu bền vững?",
    "options": [
      "Bình thản.",
      "Ưu tư.",
      "Nóng nảy.",
      "Hăng hái."
    ],
    "answer": 3,
    "explanation": "Người có kiểu khí chất hăng hái (linh hoạt) có thần kinh mạnh, cân bằng, linh hoạt nên rất hoạt bát, vui vẻ, dễ thích nghi với môi trường mới nhưng cảm xúc dễ nảy sinh và cũng dễ thay đổi.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 219,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 25,
    "question": "Khả năng đạt đến đỉnh cao kiệt xuất, hoàn chỉnh nhất trong một hay nhiều lĩnh vực biểu thị cho mức độ phát triển năng lực nào?",
    "options": [
      "Năng lực.",
      "Tài năng.",
      "Kỹ năng.",
      "Thiên tài."
    ],
    "answer": 3,
    "explanation": "Năng lực phát triển theo 3 mức độ tăng dần: Năng lực (hoàn thành có kết quả một hoạt động) -> Tài năng (hoàn thành sáng tạo, xuất sắc) -> Thiên tài (đạt đỉnh cao kiệt xuất, tạo ra bước ngoặt lịch sử trong một hay nhiều lĩnh vực).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 220,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 26,
    "question": "Bản chất của hoạt động học được phân biệt với các hoạt động khác của con người ở đặc điểm cốt lõi nào?",
    "options": [
      "Hoạt động học diễn ra một cách tự phát thông qua việc thực hiện các nhu cầu sinh hoạt hằng ngày.",
      "Hoạt động học chỉ giúp con người tích lũy những kinh nghiệm cảm tính rời rạc, không hệ thống.",
      "Hoạt động học hướng vào làm thay đổi và phát triển chính chủ thể của bản thân hoạt động đó.",
      "Hoạt động học hướng vào việc cải tạo thế giới tự nhiên để tạo ra các sản phẩm vật chất mới."
    ],
    "answer": 2,
    "explanation": "Nếu lao động hướng vào làm biến đổi đối tượng bên ngoài để tạo ra sản phẩm, thì mục đích của hoạt động học là chiếm lĩnh tri thức, kỹ năng để làm biến đổi và phát triển chính bản thân người học.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 221,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 27,
    "question": "Điểm khác biệt cơ bản giữa “kỹ năng” và “kỹ xảo” trong hoạt động học tập của học sinh là gì?",
    "options": [
      "Kỹ năng dựa trên cơ sở lý thuyết để giải quyết nhiệm vụ mới, còn kỹ xảo là hành động đã được tự động hóa nhờ luyện tập.",
      "Kỹ năng chỉ hình thành qua kinh nghiệm đời sống, còn kỹ xảo chỉ được hình thành thông qua giảng dạy lý thuyết.",
      "Kỹ năng là hành động tự động hóa nhờ luyện tập, còn kỹ xảo là khả năng vận dụng kiến thức giải quyết nhiệm vụ mới.",
      "Kỹ năng không có sự tham gia của ý thức, còn kỹ xảo luôn đòi hỏi sự kiểm soát chặt chẽ bằng thị giác và ý thức."
    ],
    "answer": 0,
    "explanation": "Kỹ năng là khả năng vận dụng kiến thức (lí thuyết) vào thực tiễn để giải quyết nhiệm vụ mới (cần sự kiểm soát của ý thức). Khi kỹ năng được luyện tập lặp đi lặp lại đến mức thuần thục, tự động hóa không cần ý thức kiểm soát trực tiếp từng động tác thì trở thành kỹ xảo.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 222,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 28,
    "question": "Để hình thành kỹ xảo đánh máy chữ bằng mười ngón cho học sinh một cách hiệu quả, giáo viên Tin học cần tổ chức quá trình luyện tập theo trình tự hợp lý nào?",
    "options": [
      "Giúp học sinh hiểu biện pháp và quy tắc đặt ngón -> Luyện tập có kiểm soát -> Tự động hóa động tác.",
      "Che kín bàn phím ngay trong buổi học đầu tiên để ép buộc học sinh hình thành cảm giác vận động.",
      "Cho học sinh gõ tự do tốc độ cao ngay từ đầu rồi mới giải thích quy tắc đặt ngón tay.",
      "Yêu cầu học sinh học thuộc lòng sơ đồ bàn phím -> Kiểm tra tốc độ -> Bỏ qua bước luyện tập thực hành."
    ],
    "answer": 0,
    "explanation": "Quá trình hình thành kỹ xảo tuân theo các giai đoạn chuẩn xác: Trước tiên người học phải nắm vững quy tắc, cách thức hành động (giai đoạn nhận thức) -> luyện tập có sự kiểm soát chặt chẽ của ý thức -> luyện tập củng cố để đạt tới sự tự động hóa.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 223,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 29,
    "question": "Khi dạy khái niệm diện tích hình tam giác cho học sinh, giáo viên hướng dẫn học sinh cắt ghép giấy màu (hành động vật chất), sau đó viết công thức S = 1/2 ah (mô hình hóa) và cuối cùng yêu cầu học sinh tính nhẩm diện tích các mảnh đất thực tế. Cách tổ chức này tuân thủ nguyên tắc nào?",
    "options": [
      "Chuyển trực tiếp từ việc học thuộc lòng định nghĩa sang luyện tập kỹ xảo tự động hóa.",
      "Dẫn dắt học sinh đi qua các giai đoạn hành động từ vật chất đến mã hóa và tinh thần.",
      "Sử dụng duy nhất mô hình gần giống vật thật để thay thế hoàn toàn tư duy trừu tượng.",
      "Tách rời giai đoạn chiếm lĩnh mối quan hệ tổng quát khỏi việc giải quyết các trường hợp cụ thể."
    ],
    "answer": 1,
    "explanation": "Theo lí thuyết hình thành hành động trí tuệ theo giai đoạn (P.Ia. Galperin), quá trình nhận thức của học sinh đi từ hành động trực tiếp trên đồ vật thật/vật chất (cắt ghép giấy) -> hành động với lời nói, kí hiệu, mô hình (công thức) -> hành động rút gọn trong đầu (tính nhẩm tinh thần).",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 224,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 30,
    "question": "Nhằm phát triển óc tưởng tượng sáng tạo cho học sinh trong các môn học sáng tác, giáo viên nên áp dụng biện pháp nào?",
    "options": [
      "Yêu cầu học sinh tập trung ghi nhớ máy móc các chi tiết trong tác phẩm để tái thiết lập lại kinh nghiệm cũ.",
      "Yêu cầu học sinh làm theo các khuôn mẫu sẵn có để đảm bảo tính chuẩn xác và an toàn của sản phẩm.",
      "Gợi mở tình huống có vấn đề, khuyến khích học sinh tự xây dựng các hình ảnh mới độc đáo.",
      "Cho phép học sinh áp dụng duy nhất thủ pháp loại suy cơ học để mô phỏng chính xác các đối tượng có thực trong đời sống."
    ],
    "answer": 2,
    "explanation": "Tưởng tượng sáng tạo chỉ nảy sinh khi gặp hoàn cảnh có vấn đề đòi hỏi phải tìm tòi cái mới. Việc gợi mở vấn đề và tôn trọng sự độc đáo giúp kích thích tư duy sáng tạo thay vì rập khuôn máy móc.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 225,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 31,
    "question": "Trẻ nhỏ thường có thái độ háo hức, ở trạng thái sẵn sàng đón chờ mẹ đi chợ về để được nhận quà. Đây là biểu hiện của hiện tượng tâm lý nào?",
    "options": [
      "Xúc cảm bộc phát.",
      "Vô thức bản năng.",
      "Hiện tượng tâm thế.",
      "Kỹ xảo vận động."
    ],
    "answer": 2,
    "explanation": "Tâm thế là trạng thái tâm lí chuẩn bị sẵn sàng của chủ thể hướng tới một hoạt động hay một sự kiện sắp diễn ra dựa trên kinh nghiệm trước đó.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 226,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 32,
    "question": "Quy luật về tính mềm dẻo và khả năng bù trừ trong sự phát triển tâm lý trẻ em biểu hiện ở đặc điểm nào?",
    "options": [
      "Khi một chức năng tâm lý hay sinh lý yếu đi, chức năng khác sẽ phát triển mạnh hơn để bù đắp.",
      "Các trạng thái tâm lý rời rạc dần chuyển hóa thành những nét nhân cách ổn định, trọn vẹn.",
      "Tâm lý trẻ em phát triển tuân theo quy luật sinh học tự nhiên, không phụ thuộc tác động bên ngoài.",
      "Các chức năng tâm lý phát triển đồng đều nhau ở mọi giai đoạn lứa tuổi của cá nhân."
    ],
    "answer": 0,
    "explanation": "Tính mềm dẻo và khả năng bù trừ cho thấy hệ thần kinh và tâm lí trẻ em có khả năng thích nghi cao: nếu một chức năng bị khiếm khuyết (ví dụ: khiếm thị), các chức năng khác (thính giác, xúc giác, trí nhớ) sẽ phát triển mạnh mẽ để bù đắp.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 227,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 33,
    "question": "Nguyên nhân cốt lõi dẫn đến sự xung đột trong giao tiếp giữa học sinh THCS với người lớn là gì?",
    "options": [
      "Người lớn vẫn duy trì kiểu quan hệ áp đặt như với trẻ nhỏ, mâu thuẫn với cảm giác trưởng thành của các em.",
      "Hoạt động học tập ở bậc THCS quá nặng nề khiến các em luôn rơi vào trạng thái căng thẳng thần kinh kéo dài.",
      "Các em chịu sự chi phối hoàn toàn bởi nhóm bạn tự phát nên có tính chống đối mọi quy định của gia đình.",
      "Học sinh THCS có sự suy giảm đột ngột về năng lực tư duy logic nên không hiểu được yêu cầu của người lớn."
    ],
    "answer": 0,
    "explanation": "Nét đặc trưng nhất của tuổi thiếu niên (THCS) là 'cảm giác mình đã là người lớn'. Khi cha mẹ, thầy cô vẫn đối xử, áp đặt như với trẻ con sẽ gây ra mâu thuẫn gay gắt và phản ứng chống đối.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 228,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 34,
    "question": "Khi giáo viên đặt câu hỏi bất ngờ trên lớp, một nam sinh lớp 8 thường trả lời ngập ngừng, câu cú cộc lốc, nhát gừng dù rất nắm được bài. Nguyên nhân tâm sinh lý trực tiếp của hiện tượng này là gì?",
    "options": [
      "Khả năng tư duy trừu tượng của học sinh THCS chưa phát triển nên không thể diễn đạt ý nghĩ.",
      "Vốn từ vựng của học sinh THCS bị thu hẹp lại do sự thay đổi đột ngột về môi trường học tập.",
      "Phản xạ có điều kiện với tín hiệu trực tiếp hình thành nhanh hơn phản xạ với tín hiệu từ ngữ.",
      "Học sinh THCS có tâm lý cố tình che giấu kiến thức trước tập thể để tỏ ra mình là người lớn."
    ],
    "answer": 2,
    "explanation": "Ở tuổi thiếu niên (dậy thì), hoạt động thần kinh cấp cao có sự mất cân đối tạm thời: hưng phấn mạnh hơn ức chế, và hệ thống tín hiệu thứ nhất (trực tiếp) chiếm ưu thế hơn hệ thống tín hiệu thứ hai (ngôn ngữ), khiến ngôn ngữ của các em đôi khi bị lúng túng, cộc lốc khi xúc động hoặc bất ngờ.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 229,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 35,
    "question": "Khi bị cha mẹ mắng mỏ và cấm đoán kết bạn, em M (14 tuổi) có xu hướng xa lánh gia đình, tìm đến nhóm bạn thân để tâm sự mọi chuyện thầm kín và chịu ảnh hưởng sâu sắc từ nhóm bạn này. Hiện tượng này phản ánh quy luật giao tiếp nào của tuổi thiếu niên?",
    "options": [
      "Tình bạn của thiếu niên chỉ dựa trên lợi ích vật chất nhất thời chứ chưa có sự chia sẻ nội tâm.",
      "Giao tiếp với người lớn càng gặp trục trặc thì nhu cầu giao tiếp và ảnh hưởng từ bạn bè càng lớn.",
      "Phạm vi giao tiếp của thiếu niên ngày càng mở rộng không giới hạn và thiếu tính chọn lọc cá nhân.",
      "Thiếu niên luôn coi trọng ý kiến đánh giá của người lớn hơn sự công nhận từ tập thể bạn cùng tuổi."
    ],
    "answer": 1,
    "explanation": "Ở tuổi thiếu niên, giao tiếp với bạn bè trở thành hoạt động chủ đạo. Nếu quan hệ với cha mẹ căng thẳng, thiếu sự thấu hiểu, các em sẽ càng tìm kiếm sự bù đắp, đồng cảm từ nhóm bạn và chịu sự chi phối mạnh mẽ của bạn bè.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 230,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 36,
    "question": "Theo Tâm lý học lứa tuổi, đâu là điểm khác biệt cơ bản trong hoạt động học tập của học sinh THPT so với học sinh THCS?",
    "options": [
      "Chuyển từ việc tiếp thu kiến thức rời rạc sang nghiên cứu hệ thống các cơ sở khoa học phân môn.",
      "Bắt đầu hình thành thái độ phân hóa rõ rệt giữa các môn học yêu thích và môn học không yêu thích.",
      "Hoạt động học tập bắt đầu có sự thay đổi về hình thức tổ chức và phong cách giảng dạy của giáo viên.",
      "Đòi hỏi cao về tính năng động, độc lập và gắn liền trực tiếp với khuynh hướng lựa chọn nghề nghiệp."
    ],
    "answer": 3,
    "explanation": "Học sinh THPT (tuổi đầu thanh niên) đứng trước ngưỡng cửa cuộc đời nên hoạt động học tập mang tính tự giác, độc lập trí tuệ cao và có động cơ thực tiễn rõ rệt gắn với việc chọn ngành, chọn nghề tương lai.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 231,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 37,
    "question": "Khi cần chọn trang phục dạo phố hay bàn về sở thích âm nhạc, em H (học sinh lớp 12) luôn hỏi ý kiến nhóm bạn thân; nhưng khi quyết định chọn trường đại học, em lại lắng nghe và coi trọng lời khuyên của cha mẹ. Hiện tượng này chứng tỏ điều gì?",
    "options": [
      "Học sinh THPT chưa có tính độc lập trong tư duy nên luôn dao động trước các quyết định quan trọng.",
      "Thế giới quan của học sinh THPT chưa được hình thành nên các em buộc phải dựa dẫm vào gia đình.",
      "Mối quan hệ với bạn cùng tuổi ở lứa tuổi THPT không còn giữ vai trò quan trọng như ở bậc THCS.",
      "Trong giao tiếp tự do, các em hướng về bạn bè; nhưng với giá trị sống sâu sắc, cha mẹ có ảnh hưởng mạnh hơn."
    ],
    "answer": 3,
    "explanation": "Học sinh THPT có sự phân định rõ ràng trong định hướng giá trị: với các vấn đề sinh hoạt, thị hiếu, giải trí hằng ngày thì chịu ảnh hưởng của bạn bè; nhưng trước những bước ngoặt lớn và giá trị sống cốt lõi (học vấn, nghề nghiệp, đạo đức), cha mẹ vẫn là điểm tựa tin cậy nhất.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 232,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 38,
    "question": "Để giúp học sinh THPT khắc phục xu hướng đánh giá bản thân một cách phiến diện, cường điệu hóa, giáo viên chủ nhiệm cần tổ chức hoạt động giáo dục theo hướng nào?",
    "options": [
      "Hướng dẫn học sinh kỹ năng tự giáo dục và tổ chức tập thể lớp góp ý, giúp đỡ nhau một cách khách quan.",
      "Hạn chế tổ chức các hoạt động tự đánh giá trong lớp để tránh gây ra sự tự ti hoặc tự cao ở học sinh.",
      "Chỉ tuyên dương những học sinh đạt thành tích xuất sắc và phớt lờ những khuyết điểm của các em khác.",
      "Thường xuyên đưa ra những nhận xét, đánh giá mang tính áp đặt từ phía giáo viên để học sinh tuân theo."
    ],
    "answer": 0,
    "explanation": "Tự ý thức ở học sinh THPT phát triển mạnh nhưng đôi khi còn chủ quan (tự cao hoặc tự ti). Giáo viên cần giúp các em soi mình vào tấm gương khách quan của tập thể bạn bè và rèn luyện kỹ năng tự đánh giá, tự giáo dục.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 233,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 39,
    "question": "Một sinh viên sư phạm học thuộc lòng vanh vách tất cả các chuẩn mực đạo đức nghề nghiệp nhưng khi đi thực tập lại thường xuyên đi muộn và thiếu trách nhiệm với học sinh. Hiện tượng này cho thấy sự thiếu hụt yếu tố nào trong cấu trúc hành vi đạo đức?",
    "options": [
      "Sinh viên chưa có tri thức đạo đức về các quy định của ngành giáo dục.",
      "Sinh viên chưa được trang bị đầy đủ kỹ xảo vận động trong hoạt động nghề nghiệp.",
      "Tri thức đạo đức chưa chuyển hóa thành niềm tin và động cơ đạo đức bên trong.",
      "Môi trường thực tập sư phạm không có văn bản pháp quy quy định về giờ giấc."
    ],
    "answer": 2,
    "explanation": "Biết chuẩn mực (tri thức đạo đức) mới chỉ là điều kiện cần. Để có hành vi đạo đức thực sự, tri thức đó phải được biến thành niềm tin đạo đức và động cơ thúc đẩy bên trong.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 234,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 40,
    "question": "Trong cấu trúc tâm lý của hành vi đạo đức, yếu tố nào giữ vai trò là sức mạnh tinh thần buộc các nhu cầu, ham muốn cá nhân phải phục tùng ý thức đạo đức?",
    "options": [
      "Tri thức đạo đức.",
      "Thói quen đạo đức.",
      "Nghị lực đạo đức.",
      "Thiện chí đạo đức."
    ],
    "answer": 2,
    "explanation": "Nghị lực đạo đức (ý chí đạo đức) là sức mạnh tinh thần giúp con người vượt qua khó khăn, cám dỗ và chế ngự các ham muốn ích kỷ cá nhân để hành động theo đúng chuẩn mực đạo đức.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 235,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 41,
    "question": "Khi phát hiện một đôi nam nữ học sinh lớp 8 có biểu hiện nảy sinh tình cảm thân thiết trên mức tình bạn thông thường, giáo viên chủ nhiệm nên lựa chọn cách ứng xử sư phạm nào sau đây?",
    "options": [
      "Tôn trọng, tế nhị trò chuyện riêng để định hướng các em giữ tình cảm trong sáng và tập trung học tập.",
      "Làm ngơ, không can thiệp vì xem đây là quyền tự do cá nhân và quy luật phát triển tự nhiên của lứa tuổi.",
      "Gặp gỡ gia đình hai bên để yêu cầu phụ huynh kiểm soát chặt chẽ, cấm đoán các em tiếp xúc với nhau.",
      "Phê bình công khai trước toàn trường để răn đe và ngăn chặn kịp thời tình cảm lệch lạc của các em."
    ],
    "answer": 0,
    "explanation": "Tình cảm khác giới tuổi thiếu niên là tâm lí tự nhiên nhưng rất nhạy cảm và dễ tổn thương lòng tự trọng. Cấm đoán thô bạo hay phê bình công khai sẽ gây phản tác dụng; giáo viên cần tôn trọng, tâm sự riêng tư, tế nhị để định hướng đúng đắn.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 236,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 42,
    "question": "Đứng trước tình huống một học sinh đột ngột đứng lên phản ứng gay gắt vì cho rằng giáo viên chấm điểm thiếu công bằng, người thầy giáo thể hiện “năng lực khéo léo đối xử sư phạm” bằng cách ứng xử nào sau đây?",
    "options": [
      "Tranh luận tay đôi ngay trên bục giảng để chứng minh quyền uy và sự chính xác tuyệt đối của giáo viên.",
      "Lập tức mời học sinh ra khỏi lớp và yêu cầu viết bản kiểm điểm vì thái độ vô lễ với giáo viên.",
      "Cộng thêm điểm cho học sinh ngay lập tức để xoa dịu tình hình và giữ không khí lớp học yên ổn.",
      "Bình tĩnh lắng nghe ý kiến của học sinh, hẹn trao đổi cụ thể sau giờ học và kiểm tra lại bài khách quan."
    ],
    "answer": 3,
    "explanation": "Sự khéo léo đối xử sư phạm đòi hỏi giáo viên phải làm chủ cảm xúc, tôn trọng nhân cách học sinh, không nóng giận đôi co làm gián đoạn tiết học, đồng thời giải quyết công minh, khách quan sau giờ học.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 237,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 43,
    "question": "Khi gặp một học sinh cá biệt thường xuyên gây rối, thầy giáo chủ nhiệm không bi quan hay định kiến mà kiên trì tìm hiểu nguyên nhân gia đình, tin tưởng vào khả năng tiến bộ của em và lập kế hoạch giúp đỡ từng bước. Thầy giáo này đang thể hiện rõ năng lực nào?",
    "options": [
      "Năng lực vạch dự án phát triển nhân cách học sinh.",
      "Năng lực nghiên cứu khoa học chuyên sâu.",
      "Năng lực nắm vững kỹ thuật dạy học hiện đại.",
      "Năng lực sử dụng phương tiện trực quan trong dạy học."
    ],
    "answer": 0,
    "explanation": "Năng lực vạch dự án phát triển nhân cách học sinh là khả năng biết dựa vào mục đích giáo dục để hình dung trước cần phải giáo dục cho từng học sinh những phẩm chất nhân cách nào và thiết kế lộ trình tác động phù hợp với từng cá nhân.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 238,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 44,
    "question": "Năng lực nào của người thầy giáo thể hiện khả năng “thâm nhập” vào thế giới nội tâm của trẻ, dự đoán được thuận lợi và khó khăn của học sinh trong quá trình nhận thức?",
    "options": [
      "Năng lực vạch dự án phát triển nhân cách học sinh.",
      "Năng lực khéo léo đối xử sư phạm trong tình huống bất ngờ.",
      "Năng lực tổ chức các hoạt động tập thể ngoài giờ lên lớp.",
      "Năng lực hiểu học sinh trong quá trình dạy học và giáo dục."
    ],
    "answer": 3,
    "explanation": "Năng lực hiểu học sinh là khả năng thâm nhập vào thế giới nội tâm của trẻ, nắm bắt được đặc điểm tâm lí, trình độ nhận thức cũng như dự đoán trước những thuận lợi, khó khăn của các em khi tiếp thu bài học.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 239,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 45,
    "question": "Một giáo viên luôn tỏ ra dễ dãi, bỏ qua mọi lỗi vi phạm kỷ luật của học sinh và cho điểm cao một cách vô nguyên tắc để được học sinh yêu quý. Theo tâm lý học nhân cách người thầy giáo, giáo viên này đang tạo ra điều gì?",
    "options": [
      "Năng lực khéo léo đối xử sư phạm phù hợp với đặc điểm tâm lý của tập thể lớp.",
      "Uy tín chân chính dựa trên lòng yêu thương và sự tôn trọng nhân cách học sinh.",
      "Năng lực cảm hóa học sinh thông qua tác động trực tiếp về mặt tình cảm và ý chí.",
      "Uy tín giả được hình thành bằng lối sống dễ dãi, vô nguyên tắc và nuông chiều học sinh."
    ],
    "answer": 3,
    "explanation": "Trong tâm lí học sư phạm, uy tín giả (loại uy tín giả tạo bằng sự dễ dãi, nuông chiều) xuất hiện khi giáo viên hạ thấp yêu cầu, thỏa hiệp vô nguyên tắc để lấy lòng học sinh; điều này làm hại đến sự phát triển nhân cách của người học.",
    "source": "On_Tap_Tam_Li_Hoc_K67_Co_Dap_An_Va_Giai_Thich.docx",
    "id": 240,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 1,
    "question": "Khi giáo viên đang chấm một loạt bài rất kém, bất ngờ gặp một bài ở mức khá thì có xu hướng vui hơn và cho điểm cao hơn bình thường. Hiện tượng này do quy luật tình cảm nào chi phối?",
    "options": [
      "Quy luật tương phản.",
      "Quy luật thích ứng.",
      "Quy luật di chuyển.",
      "Quy luật lây lan."
    ],
    "answer": 0,
    "explanation": "Quy luật tương phản trong đời sống tình cảm diễn ra khi hai tác động ngược chiều (hoặc trái ngược nhau về tính chất, mức độ) cùng tác động hoặc nối tiếp nhau làm tăng cường độ cảm xúc của nhau. Khi giáo viên đang chấm một loạt bài rất kém (tạo trạng thái hụt hẫng, chán nản) mà bất ngờ gặp một bài làm ở mức khá (tích cực hơn hẳn so với mặt bằng vừa chấm), sự đối lập này làm tăng mạnh cảm xúc hài lòng, khiến giáo viên đánh giá và cho điểm cao hơn mức bình thường.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 241,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 2,
    "question": "Đặc điểm nổi bật nhất trong hoạt động thần kinh cấp cao của học sinh THCS (lứa tuổi thiếu niên) là gì?",
    "options": [
      "Hệ thống tín hiệu thứ hai phát triển hoàn thiện và lấn át hoàn toàn hệ thống tín hiệu thứ nhất.",
      "Quá trình hưng phấn chiếm ưu thế, mang tính lan tỏa và ức chế phân biệt bị suy giảm.",
      "Quá trình ức chế phân biệt chiếm ưu thế tuyệt đối so với quá trình hưng phấn trên vỏ não.",
      "Cấu trúc tế bào đại não và các dây thần kinh liên hợp đã phát triển hoàn chỉnh như người lớn."
    ],
    "answer": 1,
    "explanation": "Ở lứa tuổi thiếu niên (THCS), hoạt động thần kinh cấp cao đặc trưng bởi sự mất cân bằng tương đối giữa hai quá trình hưng phấn và ức chế: quá trình hưng phấn diễn ra mạnh mẽ và dễ lan tỏa trên vỏ não, trong khi quá trình ức chế (đặc biệt là ức chế phân biệt) còn yếu và bị suy giảm tạm thời. Điều này giải thích vì sao học sinh THCS thường dễ xúc động, bốc đồng, khó kiềm chế cảm xúc và dễ phản ứng thái quá trước các tác động từ bên ngoài.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 242,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 3,
    "question": "Một học sinh lớp 11 thường xuyên có thái độ tự cao, coi thường bạn bè xung quanh, nhưng đôi khi lại rơi vào trạng thái tự ti, phê phán gay gắt những khuyết điểm nhỏ của bản thân. Đặc điểm tự ý thức nào của học sinh THPT giải thích hiện tượng này?",
    "options": [
      "Học sinh THPT hoàn toàn phụ thuộc vào nhận xét của người khác nên không có tiêu chuẩn tự đánh giá.",
      "Học sinh THPT thường có xu hướng cường điệu hóa khi tự đánh giá ưu điểm hoặc nhược điểm của mình.",
      "Khả năng tự ý thức của học sinh THPT mới chỉ dừng lại ở việc nhận thức hình ảnh thể chất bên ngoài.",
      "Sự phát triển tự ý thức ở lứa tuổi này diễn ra thụ động, thiếu tính độc lập trong phân tích bản thân."
    ],
    "answer": 1,
    "explanation": "Tự ý thức của học sinh THPT (tuổi đầu thanh niên) phát triển mạnh mẽ và mang tính chất sâu sắc, hướng vào phẩm chất nhân cách bên trong nhưng chưa thật sự ổn định và khách quan. Các em dễ rơi vào xu hướng cường điệu hóa (phóng đại) khi tự đánh giá bản thân: khi nhìn vào ưu điểm dễ sinh ra tự cao, kiêu ngạo; ngược lại khi đối diện với sai sót hay khuyết điểm nhỏ lại dễ bi quan, tự ti và phê phán bản thân một cách gay gắt.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 243,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 4,
    "question": "Nhằm hạn chế tác động tiêu cực từ các nhóm, hội tự phát ngoài nhà trường đối với học sinh THPT, nhà trường và giáo viên cần thực hiện giải pháp nào sau đây?",
    "options": [
      "Tổ chức các hoạt động tập thể trong nhà trường phong phú, sinh động để thu hút tính tích cực của các em.",
      "Ban hành nội quy cấm học sinh tham gia bất kỳ hoạt động giao lưu nào ngoài phạm vi lớp học.",
      "Chia tách các nhóm bạn thân trong lớp thành nhiều tổ khác nhau để phá vỡ sự liên kết giữa các em.",
      "Yêu cầu phụ huynh giám sát toàn bộ thời gian rảnh rỗi của học sinh tại nhà sau giờ học chính khóa."
    ],
    "answer": 0,
    "explanation": "Nhu cầu giao tiếp, kết bạn, khẳng định bản thân và hòa nhập nhóm ở lứa tuổi THPT là nhu cầu tâm lý chính đáng và phát triển rất cao. Các biện pháp cấm đoán cực đoan, chia cắt máy móc hay kiểm soát chặt chẽ thái quá đều dễ gây phản ứng tâm lý chống đối và làm rạn nứt niềm tin. Giải pháp sư phạm đúng đắn nhất là tổ chức các câu lạc bộ, hoạt động tập thể lành mạnh, hấp dẫn ngay trong nhà trường để thu hút năng lượng tích cực và định hướng giá trị cho các em.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 244,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 5,
    "question": "Mức độ năng lực biểu thị việc con người hoàn thành có kết quả một công việc một cách sáng tạo gọi là gì?",
    "options": [
      "Tài năng.",
      "Năng khiếu.",
      "Năng lực.",
      "Thiên tài."
    ],
    "answer": 0,
    "explanation": "Trong Tâm lý học, các mức độ phát triển của năng lực được phân chia rõ ràng: Năng khiếu là những mầm mống, dấu hiệu ban đầu báo hiệu khả năng phát triển; Năng lực là mức độ hoàn thành có kết quả một hoạt động nhất định; Tài năng là mức độ năng lực cao hơn, biểu thị sự hoàn thành công việc có kết quả xuất sắc và mang tính sáng tạo; Thiên tài là mức độ cao nhất, kiệt xuất nhất của tài năng, tạo ra những giá trị mang ý nghĩa lịch sử và thời đại.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 245,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 6,
    "question": "Sau khi kết thúc giờ giảng trên lớp, một giáo viên vẫn tiếp tục trăn trở suy nghĩ về cách giải thích một khái niệm khó sao cho học sinh dễ hiểu hơn ở tiết sau. Hiện tượng này minh họa cho đặc điểm nào của lao động sư phạm?",
    "options": [
      "Tính tái sản xuất mở rộng sức lao động xã hội của hoạt động dạy học.",
      "Tính nghệ thuật trong biểu đạt ngôn ngữ và cử chỉ của người thầy giáo.",
      "Tính quán tính của trí tuệ trong nghề lao động trí óc chuyên nghiệp.",
      "Tính chất đóng khung về mặt không gian và thời gian của nghề dạy học."
    ],
    "answer": 2,
    "explanation": "Lao động sư phạm là một dạng lao động trí óc đặc thù nên không bị đóng khung cứng nhắc trong thời gian lên lớp hay không gian bục giảng. Nhờ tính quán tính của trí tuệ nghề nghiệp, tư duy của người giáo viên vẫn tiếp tục vận hành ngay cả sau khi hết tiết dạy để trăn trở, phân tích và tìm tòi phương pháp truyền đạt tối ưu nhất cho học sinh.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 246,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 7,
    "question": "Trong dạy học, để nâng cao hiệu quả ôn tập gìn giữ tri thức lâu dài cho học sinh, giải pháp nào dưới đây là đúng đắn?",
    "options": [
      "Chỉ tập trung ôn tập khi bài học đã bị quên hoàn toàn để kích hoạt trí nhớ khai thông.",
      "Chỉ ôn tập duy nhất một môn học cố định cho đến khi thuộc lòng mới chuyển sang môn khác để tránh hiện tượng lây lan cảm xúc.",
      "Ôn tập ngay sau khi học, ôn rải rác, ôn bằng cách tái hiện và thay đổi hình thức ôn.",
      "Áp dụng phương pháp gìn giữ tiêu cực bằng cách đọc đi đọc lại tài liệu liên tục trong nhiều giờ liền mà không giải trí."
    ],
    "answer": 2,
    "explanation": "Theo quy luật của sự quên (đường cong quên Ebbinghaus), tốc độ quên diễn ra nhanh nhất ngay sau khi vừa tiếp nhận thông tin và giảm dần về sau. Do đó, để củng cố trí nhớ bền vững, cần tổ chức ôn tập sớm ngay sau khi học, chia nhỏ thời gian ôn (ôn rải rác thay vì ôn dồn dập), tích cực vận dụng hình thức tái hiện (tự nhớ lại, tự diễn đạt) và đa dạng hóa cách thức ôn tập.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 247,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 8,
    "question": "Loại chú ý nào được thực hiện nhằm hướng tới một mục tiêu xác định từ trước và đòi hỏi chủ thể phải có sự nỗ lực của ý chí?",
    "options": [
      "Chú ý có chủ định.",
      "Chú ý sau chủ định.",
      "Chú ý trước chủ định.",
      "Chú ý không chủ định."
    ],
    "answer": 0,
    "explanation": "Chú ý có chủ định là loại chú ý có mục đích được đặt ra từ trước và đòi hỏi chủ thể phải có sự nỗ lực nhất định của ý chí để khắc phục khó khăn, duy trì sự tập trung vào đối tượng. Điều này phân biệt rõ với chú ý không chủ định (xảy ra tự nhiên do đặc điểm mới lạ, hấp dẫn của kích thích) và chú ý sau chủ định (nảy sinh từ chú ý có chủ định nhưng khi đã say mê thì không còn đòi hỏi nỗ lực ý chí căng thẳng).",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 248,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 9,
    "question": "Trong giờ học, một giáo viên thường nói quá nhanh, phát âm thiếu mạch lạc và sử dụng nhiều từ ngữ địa phương khó hiểu khiến học sinh nhanh mệt mỏi và mất tập trung. Hạn chế này thuộc về mặt nào của năng lực ngôn ngữ sư phạm?",
    "options": [
      "Mặt hình thức biểu đạt của ngôn ngữ.",
      "Mặt nội dung thông tin của ngôn ngữ.",
      "Mặt định hướng nhận thức của ngôn ngữ.",
      "Mặt lập luận logic của ngôn ngữ."
    ],
    "answer": 0,
    "explanation": "Năng lực ngôn ngữ của người thầy giáo bao gồm hai phương diện thống nhất là nội dung ngôn ngữ và hình thức biểu đạt ngôn ngữ. Các yếu tố như tốc độ nói, nhịp điệu, âm lượng, độ chuẩn xác trong phát âm và cách lựa chọn từ ngữ phổ thông dễ hiểu thuộc về mặt hình thức truyền đạt của ngôn ngữ sư phạm.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 249,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 10,
    "question": "Tâm lí người là sản phẩm của quá trình nào dưới đây?",
    "options": [
      "Quá trình con người không tham gia các hoạt động xã hội.",
      "Sự tiến hóa tự nhiên hoàn toàn độc lập của các bản năng động vật.",
      "Sự biến đổi tự phát của các tế bào vỏ não theo thời gian.",
      "Hoạt động và giao tiếp của con người trong các mối quan hệ xã hội."
    ],
    "answer": 3,
    "explanation": "Theo quan điểm của Tâm lý học hoạt động, tâm lý người mang bản chất xã hội – lịch sử. Bộ não người chỉ là cơ sở vật chất tự nhiên; tâm lý người chỉ được hình thành, bộc lộ và phát triển thông qua chính quá trình con người hoạt động thực tiễn và giao tiếp trong các mối quan hệ xã hội.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 250,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 11,
    "question": "Khi rèn luyện kỹ năng giải toán có lời văn cho học sinh, giáo viên hướng dẫn các em cách tóm tắt đề bài để nhận diện yếu tố đã cho, yếu tố cần tìm và lập sơ đồ mối quan hệ giữa chúng. Biện pháp này nhằm mục đích gì?",
    "options": [
      "Loại bỏ hoàn toàn vai trò của tri thức lý thuyết trong quá trình giải quyết nhiệm vụ học tập.",
      "Rèn luyện trí nhớ máy móc giúp học sinh ghi nhớ nguyên văn các dạng đề bài đã từng làm.",
      "Giúp học sinh xây dựng mô hình khái quát để giải quyết các bài tập cùng loại một cách hệ thống.",
      "Hình thành kỹ xảo tính toán tự động hóa mà không cần đến sự kiểm soát của ý thức."
    ],
    "answer": 2,
    "explanation": "Việc tóm tắt đề bài, tách bạch cái đã biết với cái cần tìm và biểu diễn mối quan hệ giữa chúng bằng sơ đồ là thao tác mô hình hóa trong tư duy. Biện pháp này giúp học sinh thoát khỏi các chi tiết vụn vặt cụ thể để nắm bắt được cấu trúc logic chung của dạng bài, từ đó hình thành phương pháp giải khái quát áp dụng cho các bài tập cùng loại.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 251,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 12,
    "question": "Tư duy không phản ánh trực tiếp mà phản ánh gián tiếp sự vật hiện tượng. Tính gián tiếp của tư duy được cố định và biểu đạt rõ nhất qua phương tiện nào?",
    "options": [
      "Ngôn ngữ.",
      "Các phản xạ không điều kiện.",
      "Biểu tượng của trí nhớ.",
      "Các cơ quan phân tích cảm giác."
    ],
    "answer": 0,
    "explanation": "Tư duy luôn có mối quan hệ mật thiết với ngôn ngữ. Ngôn ngữ là phương tiện vật chất hóa kết quả của tư duy (khái niệm, phán đoán, suy lý), đồng thời là công cụ để con người tiến hành các thao tác tư duy và biểu đạt tính gián tiếp, khái quát của quá trình nhận thức lý tính.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 252,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 13,
    "question": "Mục tiêu cao đẹp, hình ảnh mẫu mực tương đối hoàn chỉnh có sức lôi cuốn con người vươn tới gọi là gì?",
    "options": [
      "Lí tưởng.",
      "Niềm tin.",
      "Khí chất.",
      "Hứng thú."
    ],
    "answer": 0,
    "explanation": "Lí tưởng là một mục tiêu cao đẹp, một hình ảnh mẫu mực, tương đối hoàn chỉnh có sức lôi cuốn mạnh mẽ con người vươn tới. Trong cấu trúc xu hướng nhân cách, lí tưởng là biểu hiện tập trung nhất, giữ vai trò định hướng và là động lực tinh thần mạnh mẽ nhất thúc đẩy hoạt động của cá nhân.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 253,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 14,
    "question": "Trong quá trình hình thành hành động học tập, ba hình thức tồn tại cơ bản của một khái niệm khoa học diễn ra theo trình tự nào?",
    "options": [
      "Hình thức vật chất → Hình thức tinh thần → Hình thức mã hóa.",
      "Hình thức mã hóa → Hình thức vật chất → Hình thức tinh thần.",
      "Hình thức vật chất → Hình thức mã hóa → Hình thức tinh thần.",
      "Hình thức tinh thần → Hình thức mã hóa → Hình thức vật chất."
    ],
    "answer": 2,
    "explanation": "Theo lý thuyết hình thành hành động trí tuệ theo giai đoạn (P.Ia. Galperin) và lý thuyết hoạt động học tập (V.V. Davydov), quá trình chuyển hóa khái niệm từ bên ngoài vào bên trong tâm lý người học diễn ra qua ba hình thức cơ bản theo trình tự: bắt đầu từ hành động với đối tượng vật chất (hoặc vật chất hóa), chuyển sang hình thức mã hóa (ký hiệu, sơ đồ, mô hình, ngôn ngữ), và cuối cùng chuyển vào bên trong thành hình thức tinh thần (tư duy độc lập).",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 254,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 15,
    "question": "Khi giáo viên đặt câu hỏi bất ngờ trên lớp, một nam sinh lớp 8 thường trả lời ngập ngừng, câu cú cộc lốc, nhát gừng dù em đó nắm được bài. Nguyên nhân tâm sinh lý trực tiếp của hiện tượng này là gì?",
    "options": [
      "Khả năng tư duy trừu tượng của học sinh THCS chưa phát triển nên không thể diễn đạt ý nghĩ.",
      "Vốn từ vựng của học sinh THCS bị thu hẹp lại do sự thay đổi đột ngột về môi trường học tập.",
      "Học sinh THCS có tâm lý cố tình che giấu kiến thức trước tập thể để tỏ ra mình là người lớn.",
      "Phản xạ có điều kiện với tín hiệu trực tiếp hình thành nhanh hơn phản xạ với tín hiệu từ ngữ."
    ],
    "answer": 3,
    "explanation": "Ở lứa tuổi thiếu niên (THCS), trong hoạt động thần kinh cấp cao có sự thay đổi tạm thời về mối tương quan giữa hai hệ thống tín hiệu: phản xạ có điều kiện đối với các tín hiệu trực tiếp (hình ảnh, âm thanh cụ thể) hình thành nhanh hơn so với các tín hiệu từ ngữ (hệ thống tín hiệu thứ hai). Do đó, khi bị đặt câu hỏi bất ngờ, các em thường gặp khó khăn trong việc huy động ngôn ngữ tức thời, dẫn đến nói năng ngập ngừng, nhát gừng, cộc lốc.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 255,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 16,
    "question": "Một hành vi được đánh giá là \"hành vi đạo đức\" khi hội tụ đầy đủ ba tiêu chuẩn nào sau đây?",
    "options": [
      "Tính truyền thống, tính pháp lý và tính kỷ luật.",
      "Tính cảm tính, tính tự phát và tính cá nhân hóa.",
      "Tính tự giác, tính có ích và tính không vụ lợi.",
      "Tính bắt buộc, tính phổ biến và tính hiệu quả kinh tế."
    ],
    "answer": 2,
    "explanation": "Theo Tâm lý học đạo đức, một hành vi của cá nhân chỉ được coi là hành vi đạo đức đích thực khi thỏa mãn đồng thời ba tiêu chuẩn: Tính tự giác (xuất phát từ nhận thức, tình cảm và ý chí tự nguyện của chủ thể chứ không phải bị ép buộc), Tính có ích (mang lại lợi ích cho người khác, cho tập thể và xã hội), và Tính không vụ lợi (không nhằm mưu cầu lợi ích cá nhân ích kỷ).",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 256,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 17,
    "question": "Học sinh học thuộc bài bằng cách lặp đi lặp lại từng câu chữ một cách đơn thuần mà không hiểu mối liên hệ logic bên trong của nội dung. Việc học này xuất phát từ hình thức ghi nhớ nào?",
    "options": [
      "Ghi nhớ tích cực.",
      "Ghi nhớ máy móc.",
      "Ghi nhớ có ý nghĩa.",
      "Ghi nhớ có chủ định logic."
    ],
    "answer": 1,
    "explanation": "Ghi nhớ máy móc là loại ghi nhớ dựa trên sự lặp đi lặp lại tài liệu một cách giản đơn, hình thức (như học vẹt) mà người học không cần hiểu nội dung cũng như mối liên hệ bản chất, logic bên trong giữa các phần của tài liệu.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 257,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 18,
    "question": "Nguyên nhân cốt lõi dẫn đến sự xung đột trong giao tiếp giữa học sinh THCS với người lớn là gì?",
    "options": [
      "Người lớn vẫn duy trì kiểu quan hệ áp đặt như với trẻ nhỏ, mâu thuẫn với cảm giác trưởng thành của các em.",
      "Hoạt động học tập ở bậc THCS quá nặng nề khiến các em luôn rơi vào trạng thái căng thẳng thần kinh kéo dài.",
      "Học sinh THCS có sự suy giảm đột ngột về năng lực tư duy logic nên không hiểu được yêu cầu của người lớn.",
      "Các em chịu sự chi phối hoàn toàn bởi nhóm bạn tự phát nên cố tình chống đối mọi quy định của gia đình."
    ],
    "answer": 0,
    "explanation": "Cấu tạo tâm lý mới trung tâm và quan trọng nhất của lứa tuổi thiếu niên (THCS) là \"cảm giác mình đã là người lớn\". Các em khao khát được người lớn tôn trọng, tin tưởng và đối xử bình đẳng. Xung đột nảy sinh khi cha mẹ, thầy cô vẫn giữ thói quen áp đặt, ra lệnh và đối xử với các em như trẻ con.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 258,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 19,
    "question": "Cùng xem một bức tranh nghệ thuật, người yêu hội họa thì trầm trồ khen ngợi, người không am hiểu thì cảm thấy bình thường. Hiện tượng này chứng minh đặc điểm nào của tâm lí người?",
    "options": [
      "Tâm lí người mang tính di truyền sinh học.",
      "Trạng thái tâm lí không thay đổi theo thời gian.",
      "Tâm lí người phản ánh vật lí thụ động.",
      "Hình ảnh tâm lí mang tính chủ thể."
    ],
    "answer": 3,
    "explanation": "Tâm lý người là sự phản ánh hiện thực khách quan vào não người thông qua lăng kính chủ quan của mỗi cá nhân. Cùng một khách thể tác động (bức tranh), nhưng tùy thuộc vào vốn sống, trình độ hiểu biết, nhu cầu, hứng thú và trạng thái tâm lý riêng mà mỗi chủ thể tạo ra những hình ảnh tâm lý và rung cảm khác nhau.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 259,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 20,
    "question": "Khi sáng tạo nên hình tượng nhân vật Chị Dậu trong tác phẩm Tắt đèn, nhà văn Ngô Tất Tố đã không mô tả nguyên mẫu một người phụ nữ cụ thể ngoài đời, mà tổng hợp những phẩm chất đặc trưng, tiêu biểu nhất của người nông dân Việt Nam trước Cách mạng tháng Tám. Phương pháp sáng tạo hình ảnh mới này trong tưởng tượng được gọi là gì?",
    "options": [
      "Liên hợp.",
      "Chắp ghép.",
      "Điển hình hóa.",
      "Loại suy."
    ],
    "answer": 2,
    "explanation": "Điển hình hóa là cách sáng tạo hình ảnh mới bằng cách tổng hợp những thuộc tính, phẩm chất tiêu biểu, đặc trưng nhất của một lớp người, một tầng lớp xã hội hay một nhóm sự vật hiện tượng. Phương pháp này được sử dụng phổ biến trong văn học, nghệ thuật để xây dựng nên các nhân vật điển hình như Chị Dậu, Chí Phèo, Lão Hạc...",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 260,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 21,
    "question": "Khi cần chọn trang phục dạo phố hay bàn về sở thích âm nhạc, em H (học sinh lớp 12) luôn hỏi ý kiến nhóm bạn thân; nhưng khi quyết định chọn trường đại học, em lại lắng nghe và coi trọng lời khuyên của cha mẹ. Hiện tượng này chứng tỏ điều gì?",
    "options": [
      "Trong giao tiếp tự do, các em hướng về bạn bè; nhưng với giá trị sống sâu sắc, cha mẹ có ảnh hưởng mạnh hơn.",
      "Thế giới quan của học sinh THPT chưa được hình thành nên các em buộc phải dựa dẫm vào gia đình.",
      "Học sinh THPT chưa có tính độc lập trong tư duy nên luôn dao động trước các quyết định quan trọng.",
      "Mối quan hệ với bạn cùng tuổi ở lứa tuổi THPT không còn giữ vai trò quan trọng như ở bậc THCS."
    ],
    "answer": 0,
    "explanation": "Ở tuổi đầu thanh niên (học sinh THPT), giao tiếp của các em có sự phân hóa rõ rệt theo lĩnh vực: trong sinh hoạt đời thường, thời trang, giải trí, sở thích cá nhân, các em chịu ảnh hưởng nhiều từ bạn bè đồng trang lứa; nhưng đối với những vấn đề trọng đại liên quan đến định hướng tương lai, nghề nghiệp và giá trị sống bền vững, cha mẹ và người lớn vẫn giữ vai trò tham vấn có sức ảnh hưởng quyết định.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 261,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 22,
    "question": "Quy luật nào biểu hiện khả năng thay đổi độ nhạy cảm của cảm giác cho phù hợp với sự thay đổi của cường độ kích thích?",
    "options": [
      "Quy luật ảo ảnh cảm giác.",
      "Quy luật ngưỡng cảm giác.",
      "Quy luật tác động qua lại giữa các cảm giác.",
      "Quy luật thích ứng của cảm giác."
    ],
    "answer": 3,
    "explanation": "Quy luật thích ứng của cảm giác là khả năng thay đổi độ nhạy cảm của cơ quan phân tích cảm giác cho phù hợp với sự thay đổi của cường độ kích thích: khi cường độ kích thích tăng lên thì độ nhạy cảm giảm xuống, ngược lại khi cường độ kích thích giảm đi thì độ nhạy cảm tăng lên (ví dụ: từ chỗ sáng bước vào phòng tối, ban đầu không thấy gì nhưng sau vài phút mắt thích ứng dần và nhìn rõ hơn).",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 262,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 23,
    "question": "Theo I.P. Pavlov, cơ sở sinh lý của các kiểu khí chất là sự kết hợp giữa 3 thuộc tính nào của hai quá trình thần kinh cơ bản (hưng phấn và ức chế)?",
    "options": [
      "Tính tự giác, tính ý chí và tính cảm xúc.",
      "Cường độ, tính cân bằng và tính linh hoạt.",
      "Chiều sâu, chiều rộng và độ bền vững.",
      "Biên độ, tần số và thời gian."
    ],
    "answer": 1,
    "explanation": "Nhà sinh lý học I.P. Pavlov đã chứng minh cơ sở sinh lý thần kinh của bốn kiểu khí chất (hăng hái, nóng nảy, bình thản, ưu tư) chính là sự kết hợp giữa ba thuộc tính cơ bản của hai quá trình hưng phấn và ức chế trên vỏ não: Cường độ (mạnh hay yếu), Tính cân bằng (cân bằng hay không cân bằng) và Tính linh hoạt (linh hoạt hay không linh hoạt/ì).",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 263,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 24,
    "question": "So với phản ánh nhận thức, phản ánh cảm xúc khác biệt căn bản ở điểm nào?",
    "options": [
      "Phản ánh trực tiếp các thuộc tính bề ngoài của sự vật, hiện tượng khi chúng đang tác động vào các giác quan.",
      "Phản ánh thuộc tính bản chất và các mối liên hệ có tính quy luật của hiện thực khách quan dưới hình thức các khái niệm, phán đoán.",
      "Phản ánh mối quan hệ giữa các sự vật với nhu cầu và động cơ dưới hình thức những rung động.",
      "Phản ánh kinh nghiệm đã qua của cá nhân dưới dạng các biểu tượng và hình ảnh được lưu giữ trong bộ não."
    ],
    "answer": 2,
    "explanation": "Nếu nhận thức phản ánh bản thân các thuộc tính, bản chất và quy luật của sự vật, hiện tượng dưới hình thức hình ảnh, biểu tượng, khái niệm; thì đời sống tình cảm (xúc cảm) phản ánh mối quan hệ giữa sự vật, hiện tượng với nhu cầu và động cơ của chủ thể thông qua những rung động, trải nghiệm thái độ.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 264,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 25,
    "question": "Trong cấu trúc nhân cách của người thầy giáo, phẩm chất nào được xác định là \"hạt nhân\", giữ vai trò trung tâm định hướng toàn bộ hoạt động sư phạm?",
    "options": [
      "Năng lực chế biến tài liệu.",
      "Năng lực giao tiếp sư phạm.",
      "Thế giới quan khoa học.",
      "Lý tưởng đào tạo thế hệ trẻ."
    ],
    "answer": 3,
    "explanation": "Trong cấu trúc nhân cách người giáo viên, lý tưởng đào tạo thế hệ trẻ được xem là hạt nhân giữ vai trò định hướng toàn bộ nhân cách và hoạt động nghề nghiệp của người thầy. Chính lý tưởng này tạo nên lòng yêu nghề, mến trẻ, tinh thần tận tụy và động lực giúp giáo viên vượt qua mọi khó khăn trong sự nghiệp trồng người.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 265,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 26,
    "question": "Trạng thái cảm xúc có cường độ trung bình hoặc yếu, tồn tại khá lâu và làm nền cho các hoạt động khác là gì?",
    "options": [
      "Stress.",
      "Xúc động.",
      "Cảm xúc.",
      "Tâm trạng."
    ],
    "answer": 3,
    "explanation": "Tâm trạng là một trạng thái xúc cảm có cường độ vừa phải hoặc yếu, tồn tại trong khoảng thời gian tương đối dài (vài giờ, vài ngày, thậm chí hàng tuần), không rõ nguyên nhân trực tiếp ngay lúc đó và tạo thành phông nền chi phối toàn bộ hoạt động, nhận thức và ứng xử của con người.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 266,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 27,
    "question": "Khi tổ chức giáo dục đạo đức cho một tập thể lớp, giáo viên không chỉ dừng lại ở việc rèn luyện hành vi bên ngoài mà phải chú trọng hình thành hệ động cơ đạo đức cho học sinh vì lý do nào?",
    "options": [
      "Hành vi bên ngoài luôn phản ánh chính xác tuyệt đối bản chất đạo đức bên trong của mọi học sinh.",
      "Học sinh chỉ cần có động cơ đạo đức tốt thì sẽ tự động có kỹ năng ứng xử khéo léo trong mọi tình huống.",
      "Việc hình thành động cơ đạo đức dễ thực hiện hơn nhiều so với việc uốn nắn các thói quen hành vi.",
      "Động cơ đạo đức quyết định chiều hướng tâm lý và tạo ra động lực bên trong thúc đẩy hành vi tự giác."
    ],
    "answer": 3,
    "explanation": "Cùng một hành vi biểu hiện bên ngoài nhưng có thể xuất phát từ những động cơ hoàn toàn khác nhau (vì lợi ích tập thể hoặc vì đối phó, vụ lợi). Chỉ khi hình thành được hệ động cơ đạo đức đúng đắn, học sinh mới có động lực nội tại bền vững để thực hiện hành vi đạo đức một cách tự giác ngay cả khi không có sự giám sát.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 267,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 28,
    "question": "Tri giác của con người bị quy định bởi các nhân tố như: nhu cầu; hứng thú; tình cảm; kinh nghiệm). Biểu hiện này thể hiện quy luật nào của tri giác?",
    "options": [
      "Quy luật tính lựa chọn của tri giác.",
      "Quy luật tính ổn định của tri giác.",
      "Quy luật tổng giác.",
      "Quy luật đối tượng của tri giác."
    ],
    "answer": 2,
    "explanation": "Quy luật tổng giác chỉ ra rằng tri giác của con người không chỉ phụ thuộc vào đặc điểm của vật kích thích bên ngoài mà còn chịu sự quy định mạnh mẽ bởi nội dung đời sống tâm lý và đặc điểm nhân cách của chủ thể (nhu cầu, hứng thú, tình cảm, kinh nghiệm, vốn sống, tâm thế...).",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 268,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 29,
    "question": "Tưởng tượng là quá trình tâm lí phản ánh:",
    "options": [
      "các thuộc tính bản chất của đối tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
      "những cái chưa từng có trong kinh nghiệm của cá nhân bằng cách xây dựng hình ảnh mới trên cơ sở những biểu tượng đã có.",
      "riêng lẻ từng thuộc tính của sự vật hiện tượng khi chúng đang trực tiếp tác động vào các giác quan của ta.",
      "một cách trọn vẹn các thuộc tính của sự vật, hiện tượng khi chúng trực tiếp tác động vào các giác quan của ta."
    ],
    "answer": 1,
    "explanation": "Tưởng tượng là một quá trình tâm lý phản ánh những cái chưa từng có trong kinh nghiệm của cá nhân bằng cách xây dựng những hình ảnh mới trên cơ sở những biểu tượng đã có trong trí nhớ (khác với cảm giác phản ánh từng thuộc tính riêng lẻ trực tiếp và tri giác phản ánh trọn vẹn thuộc tính bề ngoài trực tiếp).",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 269,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 30,
    "question": "Theo quan điểm của Tâm lý học Mácxít, bản chất của sự phát triển tâm lý trẻ em được xác định là quá trình nào sau đây?",
    "options": [
      "Sự tăng lên hoặc giảm đi đơn thuần về mặt số lượng các hiện tượng tâm lý có sẵn.",
      "Sự biến đổi về chất trong tâm lý thông qua hoạt động lĩnh hội nền văn hóa xã hội loài người.",
      "Sự chín muồi tự phát của các tiềm năng sinh vật được quy định sẵn bằng con đường di truyền.",
      "Sự ghi khắc thụ động các tác động từ môi trường xã hội lên cá nhân như một tờ giấy trắng."
    ],
    "answer": 1,
    "explanation": "Theo quan điểm của Tâm lý học Mácxít (L.S. Vygotsky, A.N. Leontiev), phát triển tâm lý trẻ em không phải là sự tăng lên hay giảm đi đơn thuần về số lượng, càng không phải là sự chín muồi sinh học tự phát hay tiếp nhận thụ động, mà là quá trình biến đổi về chất trong tâm lý thông qua hoạt động tích cực của trẻ nhằm lĩnh hội kinh nghiệm lịch sử – xã hội của loài người.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 270,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 31,
    "question": "Hiện tượng tâm lí diễn ra trong thời gian tương đối ngắn, có mở đầu, diễn biến và kết thúc rõ ràng được gọi là gì?",
    "options": [
      "Quá trình tâm lí.",
      "Tiềm thức tâm lí.",
      "Thuộc tính tâm lí.",
      "Trạng thái tâm lí."
    ],
    "answer": 0,
    "explanation": "Căn cứ vào thời gian tồn tại và vị trí tương đối trong nhân cách, các hiện tượng tâm lý chia làm 3 loại: Quá trình tâm lý (diễn ra trong thời gian tương đối ngắn, có mở đầu, diễn biến và kết thúc rõ ràng như cảm giác, tri giác, tư duy, xúc cảm), Trạng thái tâm lý (diễn ra dài hơn, mở đầu và kết thúc không rõ ràng, làm nền cho các hiện tượng khác như chú ý, tâm trạng), và Thuộc tính tâm lý (ổn định, bền vững, khó hình thành và khó mất đi như xu hướng, tính cách, khí chất, năng lực).",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 271,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 32,
    "question": "Thuộc tính tâm lí nào của nhân cách bao hàm hệ thống các động lực quy định tính tích cực hoạt động và sự lựa chọn thái độ của cá nhân?",
    "options": [
      "Tính cách.",
      "Xu hướng.",
      "Khí chất.",
      "Năng lực."
    ],
    "answer": 1,
    "explanation": "Xu hướng là thuộc tính tâm lý điển hình của cá nhân, bao hàm trong nó một hệ thống các động lực (nhu cầu, hứng thú, lý tưởng, thế giới quan, niềm tin) quy định tính tích cực hoạt động của cá nhân và sự lựa chọn thái độ của họ đối với hiện thực khách quan.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 272,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 33,
    "question": "Hiện tượng \"Nước chảy đá mòn\" là ví dụ minh họa cho loại phản ánh nào dưới đây?",
    "options": [
      "Phản ánh tâm lí.",
      "Phản ánh hóa học.",
      "Phản ánh vật lí.",
      "Phản ánh sinh học."
    ],
    "answer": 2,
    "explanation": "\"Nước chảy đá mòn\" là sự tác động cơ học giữa dòng nước và tảng đá làm thay đổi hình dạng, kích thước bề ngoài của đá mà không làm biến đổi cấu trúc hóa học bên trong vật chất. Đây là biểu hiện đặc trưng của hình thức phản ánh vật lí (cơ học) ở giới tự nhiên vô sinh.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 273,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 34,
    "question": "Khi thực hiện năng lực tổ chức hoạt động sư phạm cho tập thể lớp trong năm học, giáo viên chủ nhiệm cần tuân thủ yêu cầu nào để kế hoạch giáo dục đạt hiệu quả cao nhất?",
    "options": [
      "Chỉ tập trung tổ chức các hoạt động phong trào bề nổi để nâng cao thành tích thi đua của tập thể lớp.",
      "Giao toàn bộ khâu lập kế hoạch và kiểm tra thực hiện cho phụ huynh học sinh để tăng tính khách quan.",
      "Kết hợp mục tiêu trước mắt với lâu dài, đảm bảo tính nguyên tắc, tính linh hoạt và gắn với kiểm tra đánh giá.",
      "Lập kế hoạch cứng nhắc từ đầu năm và tuyệt đối không thay đổi dù tình hình thực tế của lớp biến động."
    ],
    "answer": 2,
    "explanation": "Để công tác tổ chức tập thể học sinh đạt hiệu quả giáo dục cao, kế hoạch của giáo viên chủ nhiệm phải đảm bảo tính khoa học và thực tiễn: gắn kết hài hòa giữa nhiệm vụ trước mắt với mục tiêu phát triển lâu dài, giữ vững nguyên tắc sư phạm nhưng vẫn linh hoạt điều chỉnh theo diễn biến thực tế của lớp, đồng thời luôn đi kèm cơ chế kiểm tra, đánh giá kịp thời.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 274,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 35,
    "question": "Khi tổ chức hoạt động giáo dục cho học sinh THCS, người giáo viên cần xây dựng mối quan hệ với các em dựa trên nguyên tắc cốt lõi nào?",
    "options": [
      "Trao toàn quyền tự quyết cho học sinh trong mọi hoạt động để phát huy tối đa cảm giác trưởng thành.",
      "Duy trì uy quyền tuyệt đối của người lớn, yêu cầu học sinh phục tùng vô điều kiện mọi mệnh lệnh đề ra.",
      "Áp dụng các hình thức xử phạt nghiêm khắc ngay khi học sinh có biểu hiện bướng bỉnh, bất bình.",
      "Tôn trọng tính độc lập, quyền bình đẳng của các em đồng thời khéo léo, tế nhị định hướng khi cần thiết."
    ],
    "answer": 3,
    "explanation": "Do đặc điểm \"cảm giác mình đã là người lớn\", học sinh THCS rất nhạy cảm với thái độ của người lớn. Giáo viên không nên áp đặt mệnh lệnh hay buông lỏng hoàn toàn, mà cần ứng xử theo nguyên tắc tôn trọng tính độc lập, đối xử bình đẳng như người bạn lớn, đồng thời khéo léo, tế nhị dẫn dắt, định hướng để bù đắp sự thiếu hụt về kinh nghiệm sống của các em.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 275,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 36,
    "question": "Để rèn luyện và phát triển tư duy khoa học cho học sinh THCS trong quá trình dạy học, giáo viên cần ưu tiên thực hiện biện pháp sư phạm nào?",
    "options": [
      "Chỉ sử dụng các phương tiện trực quan sinh động vì tư duy của thiếu niên chưa có khả năng khái quát hóa.",
      "Giảm bớt các bài tập đòi hỏi phân tích phức tạp để tránh gây căng thẳng cho hệ thần kinh của các em.",
      "Khuyến khích học sinh lập luận, tự chứng minh vấn đề và vận dụng tri thức giải quyết tình huống mới.",
      "Yêu cầu học sinh học thuộc lòng nguyên văn các định nghĩa trong sách giáo khoa để đảm bảo tính chính xác."
    ],
    "answer": 2,
    "explanation": "Ở bậc THCS, hoạt động học tập đòi hỏi khả năng tư duy trừu tượng – logic phát triển mạnh. Giáo viên cần tạo điều kiện cho học sinh chủ động phân tích, tổng hợp, lập luận chặt chẽ, tự chứng minh các mệnh đề khoa học và vận dụng tri thức vào tình huống mới thay vì lối học thuộc lòng thụ động.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 276,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 37,
    "question": "Tâm lí người là sản phẩm của hoạt động và giao tiếp. Để hình thành và phát triển tâm lí cho học sinh, người thầy giáo cần làm gì?",
    "options": [
      "Tổ chức lớp học theo một kiểu nhất định để học sinh tự học và trình bày kết quả trước lớp.",
      "Yêu cầu học sinh ngồi nghe giảng, làm bài tập suốt thời gian trên lớp.",
      "Tổ chức đa dạng các hoạt động thực tiễn và mối quan hệ giao tiếp tích cực cho học sinh.",
      "Tránh tổ chức các hoạt động nhóm và sinh hoạt tập thể."
    ],
    "answer": 2,
    "explanation": "Vì tâm lý người được hình thành và phát triển thông qua chính hoạt động và giao tiếp của cá nhân, nên trong quá trình dạy học và giáo dục, giáo viên cần tổ chức phong phú các hoạt động học tập, trải nghiệm thực tiễn và mở rộng môi trường giao tiếp tích cực để phát huy vai trò chủ thể của học sinh.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 277,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 38,
    "question": "Một đứa trẻ từ nhỏ bị lạc trong rừng và được bầy sói nuôi dưỡng, khi được tìm thấy không biết nói ngôn ngữ loài người, chỉ đi bằng bốn chân và có hành vi như con vật. Hiện tượng này chứng minh luận điểm nào?",
    "options": [
      "Tâm lý người không phải là chức năng của não, não người không có chức năng phản ánh hiện thực khách quan.",
      "Tâm lý người là chức năng của não, cấu trúc của bộ não là cái quyết định.",
      "Tâm lí người do bẩm sinh di truyền mà có, yếu tố di truyền sinh học là cái quyết định.",
      "Tâm lí người có nguồn gốc là thế giới khách quan, trong đó nguồn gốc xã hội là cái quyết định."
    ],
    "answer": 3,
    "explanation": "Trường hợp trẻ em bị bầy thú nuôi dưỡng cho thấy: dù đứa trẻ có bộ não sinh học bình thường và di truyền của loài người, nhưng nếu tách rời khỏi môi trường xã hội loài người, không được giao tiếp và hoạt động trong xã hội thì tâm lý người, ngôn ngữ và nhân cách vẫn không thể hình thành. Điều đó chứng minh nguồn gốc xã hội giữ vai trò quyết định sự hình thành tâm lý người.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 278,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 39,
    "question": "Một học sinh lớp 7 có chiều cao tăng vọt nhưng thường xuyên lóng ngóng, hay làm rơi vỡ đồ dùng học tập và dễ mệt mỏi khi lao động nặng. Hiện tượng này được giải thích bởi đặc điểm sinh lý nào?",
    "options": [
      "Sự cốt hóa hoàn toàn của hệ xương khiến cơ thể mất đi tính linh hoạt trong các thao tác vận động.",
      "Quá trình ức chế trên vỏ não diễn ra quá mạnh làm kìm hãm sự phối hợp vận động của các chi.",
      "Hệ xương phát triển nhanh nhưng không cân đối với hệ cơ và hệ tim mạch phát triển chậm hơn.",
      "Tuyến sinh dục ngừng hoạt động tạm thời gây ra sự rối loạn chức năng điều khiển của tiểu não."
    ],
    "answer": 2,
    "explanation": "Trong giai đoạn dậy thì của lứa tuổi thiếu niên (THCS), cơ thể phát triển mạnh nhưng thiếu cân đối: hệ xương (đặc biệt là xương ống tay, chân) dài ra rất nhanh trong khi hệ cơ phát triển chậm hơn, đồng thời tim lớn nhanh nhưng đường kính mạch máu phát triển chưa tương xứng. Sự mất cân đối tạm thời này khiến các em dễ lóng ngóng, vụng về và nhanh mệt khi vận động.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 279,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 40,
    "question": "Học sinh có kiểu khí chất \"Ưu tư\" khi bị phê bình gay gắt trước tập thể thường có phản ứng tủi thân, về nhà khóc một mình. Phản ứng này xuất phát từ đặc điểm tâm lí/thần kinh nào?",
    "options": [
      "Hệ thần kinh mạnh, cân bằng, linh hoạt, nhịp độ tâm lí nhanh.",
      "Tính nhạy cảm cao, khả năng chịu đựng kích thích yếu và nhịp độ tâm lí chậm.",
      "Tính hướng ngoại trội hơn hướng nội, nhịp độ tâm lí nhanh.",
      "Khả năng thích ứng cực nhanh, nhịp độ tâm lí nhanh với hoàn cảnh mới."
    ],
    "answer": 1,
    "explanation": "Người có kiểu khí chất ưu tư tương ứng với kiểu thần kinh yếu (cả hưng phấn và ức chế đều yếu). Đặc điểm nổi bật của họ là tính nhạy cảm rất cao, khả năng chịu đựng tác động mạnh kém (dễ bị tổn thương trước lời phê bình gay gắt), nhịp độ tâm lý chậm nhưng cảm xúc diễn ra sâu sắc, bền bỉ và hướng nội.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 280,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 41,
    "question": "Biểu hiện của tự ý thức ở cá nhân là gì?",
    "options": [
      "Phản ứng tự vệ khi gặp nguy hiểm trong tự nhiên.",
      "Bộc phát các hành động theo bản năng di truyền.",
      "Tự nhận thức, tự đánh giá và tự điều chỉnh, tự hoàn thiện bản thân.",
      "Bắt chước hành vi của người khác một cách tự động."
    ],
    "answer": 2,
    "explanation": "Tự ý thức là ý thức hướng vào chính bản thân mình, biến bản thân thành đối tượng nhận thức của chính mình. Biểu hiện đầy đủ của tự ý thức bao gồm ba mặt: tự nhận thức về đặc điểm cơ thể và tâm lý của mình, tự đánh giá thái độ và hành vi của bản thân, và tự điều chỉnh, tự giáo dục để hoàn thiện nhân cách.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 281,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 42,
    "question": "Khi mới đeo chiếc đồng hồ, ta cảm thấy rất rõ sự tiếp xúc của nó trên da. Nhưng chỉ một lúc sau, ta không còn cảm giác về sự tồn tại của chiếc đồng hồ đó nữa. Hiện tượng này minh chứng cho quy luật nào?",
    "options": [
      "Quy luật phân phối chú ý.",
      "Quy luật ảo ảnh tri giác.",
      "Quy luật ngưỡng cảm giác.",
      "Quy luật thích ứng cảm giác."
    ],
    "answer": 3,
    "explanation": "Theo quy luật thích ứng cảm giác, khi một kích thích tác động liên tục, kéo dài với cường độ không đổi (sự tì đè nhẹ của dây đồng hồ lên da cổ tay), độ nhạy cảm của cảm giác xúc giác sẽ giảm dần cho đến khi mất hẳn cảm giác về sự tồn tại của kích thích đó.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 282,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 43,
    "question": "Để hình thành khái niệm khoa học cho học sinh theo đúng quy luật tâm lý học dạy học, bước đầu tiên giáo viên cần thực hiện trong tiết dạy là gì?",
    "options": [
      "Đưa ra ngay định nghĩa chính xác của khái niệm để học sinh ghi chép và học thuộc.",
      "Yêu cầu học sinh làm ngay các bài tập vận dụng khái niệm vào những tình huống thực tiễn.",
      "Hệ thống hóa khái niệm mới vào mạng lưới các tri thức cũ mà học sinh đã được học trước đó.",
      "Tạo tình huống có vấn đề nhằm khơi dậy nhu cầu nhận thức và lòng khao khát tìm hiểu ở học sinh."
    ],
    "answer": 3,
    "explanation": "Trong quy trình tổ chức hình thành khái niệm khoa học cho học sinh theo Tâm lý học dạy học, khâu mở đầu tiên quyết là làm nảy sinh nhu cầu nhận thức của học sinh thông qua việc tạo tình huống có vấn đề. Chỉ khi có nhu cầu và động cơ nhận thức, học sinh mới tích cực tham gia vào các hành động phân tích, trừu tượng hóa để chiếm lĩnh khái niệm.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 283,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 44,
    "question": "Quá trình trí nhớ làm sống lại những nội dung đã ghi nhớ và gìn giữ mà không cần tri giác lại tài liệu gọi là:",
    "options": [
      "Nhớ lại.",
      "Nhận lại.",
      "Học thuộc lòng.",
      "Thuật nhớ."
    ],
    "answer": 0,
    "explanation": "Trong giai đoạn tái hiện của trí nhớ có hai mức độ: Nhận lại là làm sống lại những hình ảnh, nội dung đã ghi nhớ khi tri giác lại chính đối tượng đó; Nhớ lại là khả năng làm sống lại những nội dung đã ghi nhớ và gìn giữ trong óc mà không cần tri giác lại đối tượng hoặc tài liệu.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 284,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 45,
    "question": "Nhằm duy trì hiệu quả loại chú ý đòi hỏi sự nỗ lực của ý chí (chú ý có chủ định) ở học sinh trong tiết học dài, biện pháp sư phạm nào sau đây là tối ưu nhất?",
    "options": [
      "Tổ chức liên tục các hoạt động giải trí không liên quan đến nội dung bài học.",
      "Để học sinh tự do hoạt động cá nhân và không giao nhiệm vụ cụ thể trong giờ học.",
      "Áp dụng các hình thức đe dọa, xử phạt điểm nặng đối với học sinh không tập trung.",
      "Xác định rõ mục đích, nhiệm vụ học tập rõ ràng và kích thích động cơ, hứng thú học tập của học sinh."
    ],
    "answer": 3,
    "explanation": "Chú ý có chủ định phụ thuộc trực tiếp vào việc ý thức rõ ràng về mục đích hoạt động và thái độ, hứng thú của chủ thể đối với nhiệm vụ. Khi giáo viên nêu rõ mục tiêu học tập và khơi gợi được hứng thú nhận thức, chú ý có chủ định sẽ được duy trì bền vững và dễ dàng chuyển hóa thành chú ý sau chủ định, giúp học sinh tập trung sâu mà ít mệt mỏi.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 285,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 46,
    "question": "Muốn kích thích hoạt động tư duy tích cực và độc lập của học sinh trong giờ học, điều quan trọng nhất giáo viên cần làm là gì?",
    "options": [
      "Yêu cầu học sinh giữ trật tự tuyệt đối và giơ tay phát biểu.",
      "Đọc chép thật nhanh toàn bộ nội dung tài liệu.",
      "Tạo ra hoàn cảnh (tình huống) có vấn đề vừa sức với học sinh.",
      "Đưa ra các câu hỏi quá khó vượt xa trình độ học sinh."
    ],
    "answer": 2,
    "explanation": "Tư duy chỉ nảy sinh khi con người gặp hoàn cảnh (tình huống) có vấn đề — tức tình huống chứa đựng mâu thuẫn giữa cái đã biết và cái cần tìm mà tri thức cũ chưa giải quyết được ngay. Tuy nhiên, tình huống đó phải nằm trong \"vùng phát triển gần\" (vừa sức với trình độ của học sinh) thì mới kích thích được các em tích cực suy nghĩ.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 286,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 47,
    "question": "Kiểu khí chất nào có đặc điểm phản ứng mạnh mẽ, dễ bị kích động, làm việc nhiệt tình sôi nổi nhưng dễ chán nản khi gặp thất bại?",
    "options": [
      "Nóng nảy.",
      "Bình thản.",
      "Ưu tư.",
      "Hăng hái."
    ],
    "answer": 0,
    "explanation": "Khí chất nóng nảy tương ứng với kiểu thần kinh mạnh, không cân bằng (quá trình hưng phấn mạnh hơn quá trình ức chế). Người có khí chất này thường hành động mạnh mẽ, quyết liệt, bộc trực, làm việc đầy nhiệt huyết sôi nổi nhưng dễ bị kích động, thiếu kiềm chế và dễ nản chí khi gặp trở ngại, thất bại.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 287,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 48,
    "question": "Hai nhân tố nào đóng vai trò động lực chủ đạo nào mà bộ não của vượn đã tiến hóa thành bộ óc con người, từ đó dẫn đến sự nảy sinh và phát triển của ý thức theo quan điểm Mác – Lê nin?",
    "options": [
      "Kinh tế và chính trị.",
      "Khí hậu và môi trường sống.",
      "Lao động và ngôn ngữ.",
      "Kinh tế và xã hội."
    ],
    "answer": 2,
    "explanation": "Theo quan điểm của chủ nghĩa Mác – Lênin (Ph. Ăngghen), chính lao động và ngôn ngữ là hai sức kích thích chủ yếu đã biến bộ não của loài vượn cổ dần tiến hóa thành bộ óc của con người hiện đại, đồng thời là nguồn gốc xã hội trực tiếp làm nảy sinh và phát triển ý thức con người.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 288,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 49,
    "question": "Khi giải bài toán vẽ 3 đường thẳng đi qua 4 điểm mà không nhấc bút, nhiều học sinh không giải được vì cứ cố gắng vẽ các đường thẳng nằm gọn trong phạm vi 4 điểm đó. Nguyên nhân nào cản trở sự hình thành kỹ năng giải bài tập này?",
    "options": [
      "Nội dung bài toán quá trừu tượng vượt quá ngưỡng nhận thức của học sinh.",
      "Sự suy giảm khả năng tập trung chú ý do tác động của môi trường xung quanh.",
      "Sự ảnh hưởng tiêu cực của tâm thế và thói quen tư duy rập khuôn có sẵn.",
      "Sự thiếu hụt tri thức lý thuyết cơ bản về hình học phẳng của học sinh."
    ],
    "answer": 2,
    "explanation": "Trong quá trình giải quyết vấn đề, tâm thế (khuynh hướng sẵn sàng hành động theo cách thức đã quen thuộc) và tính rập khuôn của tư duy khiến học sinh tự giới hạn đường vẽ trong phạm vi hình vuông tạo bởi 4 điểm, cản trở việc mở rộng nét vẽ ra ngoài phạm vi đó để tìm lời giải đúng.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 289,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  },
  {
    "number": 50,
    "question": "Câu tục ngữ \"Yêu nhau yêu cả đường đi, ghét nhau ghét cả tông chi họ hàng\" là biểu hiện của quy luật tình cảm nào?",
    "options": [
      "Quy luật di chuyển.",
      "Quy luật pha trộn.",
      "Quy luật lây lan.",
      "Quy luật thích ứng."
    ],
    "answer": 0,
    "explanation": "Quy luật di chuyển của tình cảm là hiện tượng tình cảm, xúc cảm của con người có thể lan truyền, chuyển dịch từ đối tượng (hoặc con người) này sang các đối tượng, sự vật hay con người khác có liên quan đến đối tượng gây nên tình cảm ban đầu.",
    "source": "Trac_Nghiem_Tam_Ly_Hoc_50_Cau_Co_Giai_Thich.docx",
    "id": 290,
    "answerSource": "Đáp án trong tài liệu",
    "explanationSource": "Lời giải trong tài liệu"
  }
];