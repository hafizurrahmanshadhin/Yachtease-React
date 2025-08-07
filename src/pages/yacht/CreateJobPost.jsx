import CreatableSelect from '@/components/shared/form/CreatableSelect';
import { useGetJobCategoryList, useGetSkillsList } from '@/hook/lists.hook';
import { useState } from 'react';
import { Controller } from 'react-hook-form';
import { Link } from 'react-router';
import Switch from '../../assets/Switch.svg';
import deleteButton from '../../assets/delete.svg';
import downArrow from '../../assets/downArrow.svg';
import leftArrow from '../../assets/leftArrow.svg';
import paraOne from '../../assets/paraOne.svg';
import paraThree from '../../assets/paraThree.svg';
import paraTwo from '../../assets/paraTwo.svg';
import rightArrow from '../../assets/rightArrow.svg';
import setting from '../../assets/setting.svg';
import successful from '../../assets/successful.svg';
import textBold from '../../assets/textBold.svg';
import textFormat from '../../assets/textFormat.svg';
import textItalic from '../../assets/textItalic.svg';
import textUnderline from '../../assets/textUnderline.svg';
import CustomRadio from '../../components/CustomRadioButton';
import PostSuccessfulModal from '../../components/PostSuccessfulModal';
import { useCreateYachtJob } from '../../hook/yacht-my-job.hook';

function CreateJobPost() {
  const {
    mutate: createJob,
    isPending,
    showSuccess,
    setShowSuccess,
    form,
    editorRef,
  } = useCreateYachtJob();

  const handleCloseModal = () => {
    setShowSuccess(false);
  };

  const { data: skillOptions, isLoading: isSkillsLoading } = useGetSkillsList();
  const { data: jobCategory, isLoading: isJobCategoryLoading } =
    useGetJobCategoryList();

  const [isTemporary, setIsTemporary] = useState(false);

  // Text formatting functions
  const applyBold = () => {
    document.execCommand('bold');
    saveEditorState();
  };

  const applyItalic = () => {
    document.execCommand('italic');
    saveEditorState();
  };

  const applyUnderline = () => {
    document.execCommand('underline');
    saveEditorState();
  };

  // Align text to the left
  const alignLeft = () => {
    document.execCommand('justifyLeft', false, null);
    saveEditorState();
  };

  // Align text to the right
  const alignRight = () => {
    document.execCommand('justifyRight', false, null);
    saveEditorState();
  };

  // Justify text
  const justifyText = () => {
    document.execCommand('justifyFull', false, null);
    saveEditorState();
  };

  const [history, setHistory] = useState(['']); // Initialize with empty string or initial content
  const [redoHistory, setRedoHistory] = useState([]);

  const saveEditorState = () => {
    // Save the current content of the editor to the history array
    const editorContent = editorRef.current.innerHTML;
    setHistory((prevHistory) => [...prevHistory, editorContent]);
    setRedoHistory([]); // Clear redo history when new edit is made
  };

  const handleUndo = () => {
    if (history.length > 1) {
      // Pop the last state from the history stack and set it as the editor content
      const newHistory = [...history];
      const lastState = newHistory.pop(); // Remove the last state
      setRedoHistory([lastState, ...redoHistory]); // Add to redo history
      setHistory(newHistory); // Update history
      editorRef.current.innerHTML = newHistory[newHistory.length - 1]; // Set the editor content
    }
  };

  const handleRedo = () => {
    if (redoHistory.length > 0) {
      // Pop the last redo state and push it back to the history stack
      const newRedoHistory = [...redoHistory];
      const redoState = newRedoHistory.shift(); // Remove the first redo state
      setHistory([...history, redoState]); // Add it to history
      setRedoHistory(newRedoHistory); // Update redo history
      editorRef.current.innerHTML = redoState; // Set the editor content to redo state
    }
  };

  const onSubmit = (data) => {
    console.log('Raw form data:', data);

    // Get editor content and handle empty state
    const editorContent = editorRef.current?.innerHTML || '';
    const jobDescription =
      editorContent.trim() === '' || editorContent === '<br>'
        ? ''
        : editorContent;

    // Check if job_category_id exists in data
    if (!data.job_category_id) {
      toast.error('Please select a job category');
      return;
    }

    const transformedData = {
      job_title: data.job_title,
      job_category_id: data.job_category_id, // Should already be a number
      location: data.location,
      employment_type: data.employment_type,
      application_deadline: data.application_deadline,
      number_of_openings: data.number_of_openings,
      start_date: data.start_date,
      end_date: data.end_date,
      rate_amount_from: data.rate_amount_from,
      rate_amount_to: data.rate_amount_to,
      job_description: jobDescription,
      skills:
        data.skills?.map((skill) => {
          console.log('Processing skill:', skill); // Debug log

          // Handle different skill formats
          if (typeof skill === 'string') {
            return skill; // Already a string
          }

          if (typeof skill === 'object' && skill !== null) {
            // For CreatableSelect new items: { label: "...", value: "...", __isNew__: true }
            if (skill.__isNew__) {
              return skill.label || skill.value;
            }
            // For existing skills from API: { id: 26, value: 26, label: "Boat handling" }
            return skill.label;
          }

          return skill; // Fallback
        }) || [],
    };

    createJob(transformedData);
  };

  return (
    <section className="px-0 sm:px-4 lg:px-8">
      <h1 className="dashboard-page-title mb-4">Create Job</h1>

      {showSuccess ? (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-60 transform transition-all ease-out  duration-300">
          <PostSuccessfulModal>
            <div className="flex justify-end">
              <img
                src={deleteButton}
                alt="Close"
                className="cursor-pointer"
                onClick={handleCloseModal}
              />
            </div>
            <div className="flex flex-col items-center gap-6 text-center">
              <img src={successful} alt="Success" className="w-50 h-50" />
              <h1 className="text-white text-2xl font-semibold">
                Job Successfully Posted!
              </h1>
              <p className="text-white/70 text-sm">
                Your job listing is now live and ready to attract candidates.
              </p>
              <Link
                to="/dashboard/yacht/my-job"
                className="px-5 py-3.5 bg-primary text-[#0f2836] font-medium rounded border border-white/30 hover:bg-primary/80 transition-all"
              >
                View Job Post
              </Link>
            </div>
          </PostSuccessfulModal>
        </div>
      ) : (
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 sm:flex-row flex-col">
            <div className="flex flex-col gap-2 w-full">
              <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                Job Title
              </label>
              <input
                className="rounded-md border-[0.5px] border-white/40 opacity-60 p-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full"
                placeholder="Enter job title"
                {...form.register('job_title')}
              />
            </div>

            <div className="flex flex-col gap-2 w-full">
              <label
                htmlFor="job_category_id"
                className="block sm:mb-2 text-base font-medium text-white"
              >
                Job Category
              </label>
              <div className="w-full relative cursor-pointer">
                <Controller
                  name="job_category_id"
                  control={form.control}
                  rules={{ required: 'Please select a job category' }}
                  render={({ field, fieldState }) => (
                    <>
                      <select
                        className="rounded-md border-[0.5px] border-white/40 opacity-60 p-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full appearance-none pr-10"
                        id="job_category_id"
                        value={field.value || ''}
                        onChange={(e) => {
                          const value = e.target.value;
                          console.log('Selected job category:', value); // Debug log
                          field.onChange(value ? Number(value) : null);
                        }}
                        disabled={isJobCategoryLoading}
                      >
                        <option value="">Select Job Category</option>
                        {jobCategory?.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                      {fieldState.error && (
                        <span className="text-red-500 text-sm">
                          {fieldState.error.message}
                        </span>
                      )}
                    </>
                  )}
                />
                <img
                  src={downArrow}
                  alt="Dropdown Arrow"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col xl:flex-row xl:items-center gap-6">
            <div className="flex flex-col gap-2 basis-1/2">
              <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                Location
              </label>
              <input
                type="text"
                className="rounded-md border-[0.5px] border-white/40 opacity-60 p-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full"
                placeholder="Location"
                {...form.register('location')}
              />
            </div>
            <div className="basis-1/2 flex flex-col gap-2">
              <p className="text-base sm:mb-2 font-medium leading-[21px] tracking-[-0.14px] text-light">
                Employment Type
              </p>
              <Controller
                name="employment_type"
                control={form.control}
                render={({ field }) => (
                  <div className="flex gap-2 lg:gap-4 items-center justify-between flex-wrap">
                    <CustomRadio
                      label="Rotational"
                      value="rotational"
                      selectedValue={field.value}
                      onChange={(val) => {
                        field.onChange(val);
                        setIsTemporary(false);
                      }}
                      color="#F9FD9E"
                    />
                    <CustomRadio
                      label="Permanent"
                      value="permanent"
                      selectedValue={field.value}
                      onChange={(val) => {
                        field.onChange(val);
                        setIsTemporary(false);
                      }}
                      color="#F9FD9E"
                    />
                    <CustomRadio
                      label="Temporary"
                      value="temporary"
                      selectedValue={field.value}
                      onChange={(val) => {
                        field.onChange(val);
                        setIsTemporary(val === 'temporary');
                      }}
                      color="#F9FD9E"
                    />
                    <CustomRadio
                      label="Day Work"
                      value="dayWork"
                      selectedValue={field.value}
                      onChange={(val) => {
                        field.onChange(val);
                        setIsTemporary(false);
                      }}
                      color="#F9FD9E"
                    />
                  </div>
                )}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 flex-col sm:flex-row ">
            <div className="flex flex-col gap-2 w-full">
              <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                Application Deadline
              </label>
              <label
                className="relative flex items-center justify-between rounded-md border-[0.5px] border-white/40 opacity-60 px-4 bg-[#091820] w-full cursor-pointer"
                onClick={(e) =>
                  e.currentTarget.querySelector('input').showPicker()
                }
              >
                <input
                  type="date"
                  className="w-full bg-transparent border-none outline-none text-white placeholder-white/70 py-2 cursor-pointer"
                  style={{
                    colorScheme: 'dark',
                    WebkitAppearance: 'none',
                    MozAppearance: 'none',
                    appearance: 'none',
                  }}
                  {...form.register('application_deadline')}
                />
                <span className="absolute right-4 text-white cursor-pointer">
                  📅
                </span>
              </label>
            </div>
            <div className="flex flex-col gap-2 w-full">
              <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                Number of Openings
              </label>
              <Controller
                name="number_of_openings"
                control={form.control}
                render={({ field }) => (
                  <input
                    type="number"
                    className="rounded-md border-[0.5px] border-white/40 opacity-60 p-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full"
                    placeholder="15"
                    min="0"
                    onKeyDown={(e) => {
                      if (e.key === '-' || e.key === 'e' || e.key === '+') {
                        e.preventDefault();
                      }
                    }}
                    value={field.value || ''}
                    onChange={(e) =>
                      field.onChange(
                        e.target.value ? Number(e.target.value) : ''
                      )
                    }
                  />
                )}
              />
            </div>
          </div>

          {isTemporary && (
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 sm:flex-row flex-col">
              <div className="flex flex-col gap-2 w-full">
                <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                  Start Date
                </label>
                <label
                  className="relative flex items-center justify-between rounded-md border-[0.5px] border-white/40 opacity-60 px-4 bg-[#091820] w-full cursor-pointer"
                  onClick={(e) =>
                    e.currentTarget.querySelector('input').showPicker()
                  }
                >
                  <input
                    type="date"
                    className="w-full bg-transparent border-none outline-none text-white placeholder-white/70 py-2 cursor-pointer"
                    style={{
                      colorScheme: 'dark',
                      WebkitAppearance: 'none',
                      MozAppearance: 'none',
                      appearance: 'none',
                    }}
                    {...form.register('start_date')}
                  />
                  <span className="absolute right-4 text-white cursor-pointer">
                    📅
                  </span>
                </label>
              </div>
              <div className="flex flex-col gap-2 w-full relative">
                <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                  End Date
                </label>

                <label
                  className="relative flex items-center justify-between rounded-md border-[0.5px] border-white/40 opacity-60 px-4 bg-[#091820] w-full cursor-pointer"
                  onClick={(e) =>
                    e.currentTarget.querySelector('input').showPicker()
                  }
                >
                  <input
                    type="date"
                    className="w-full bg-transparent border-none outline-none text-white placeholder-white/70 py-2 cursor-pointer"
                    style={{
                      colorScheme: 'dark',
                      WebkitAppearance: 'none',
                      MozAppearance: 'none',
                      appearance: 'none',
                    }}
                    {...form.register('end_date')}
                  />
                  <span className="absolute right-4 text-white cursor-pointer">
                    📅
                  </span>
                </label>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 sm:flex-row flex-col">
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 z-0 flex-1">
              <div className="flex flex-col gap-2 w-full ">
                <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                  Rate Amount
                </label>
                <div className="flex items-center gap-4">
                  <Controller
                    name="rate_amount_from"
                    control={form.control}
                    render={({ field }) => (
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        onKeyDown={(e) => {
                          if (e.key === '-' || e.key === 'e' || e.key === '+') {
                            e.preventDefault();
                          }
                        }}
                        className="rounded-md border-[0.5px] border-white/40 opacity-60 p-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full"
                        placeholder="2250"
                        value={field.value || ''}
                        onChange={(e) =>
                          field.onChange(
                            e.target.value ? parseFloat(e.target.value) : ''
                          )
                        }
                      />
                    )}
                  />
                  <img className="cursor-pointer" src={Switch} alt="icon" />
                  <Controller
                    name="rate_amount_to"
                    control={form.control}
                    render={({ field }) => (
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        onKeyDown={(e) => {
                          if (e.key === '-' || e.key === 'e' || e.key === '+') {
                            e.preventDefault();
                          }
                        }}
                        className="rounded-md border-[0.5px] border-white/40 opacity-60 p-3 bg-[#091820] placeholder:text-secondary placeholder:text-white/70 text-light text-sm leading-[21px] tracking-[-0.14px] w-full"
                        placeholder="5550"
                        value={field.value || ''}
                        onChange={(e) =>
                          field.onChange(
                            e.target.value ? parseFloat(e.target.value) : ''
                          )
                        }
                      />
                    )}
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 z-0 flex-1">
              <div className="flex flex-col gap-2 w-full ">
                <label className="text-base font-medium leading-[21px] tracking-[-0.14px] text-light">
                  Skills
                </label>

                <CreatableSelect
                  form={form}
                  name="skills"
                  placeholder="Select skills"
                  options={skillOptions}
                  disabled={isSkillsLoading}
                  isLoading={isSkillsLoading}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col rounded-md border-[0.5px] border-white/40 opacity-60 bg-[#091820] z-0">
            <div className="flex items-center justify-between p-4 border-b-[0.5px] border-white/40">
              <div className="w-full flex items-center justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0 sm:gap-2 lg:gap-5 mr-6 sm:mr-8 md:mr-12 lg:mr-16">
                    <img
                      src={textBold}
                      alt="Bold"
                      className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                      onClick={applyBold}
                    />
                    <img
                      src={textItalic}
                      alt="Italic"
                      className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                      onClick={applyItalic}
                    />
                    <img
                      src={textUnderline}
                      alt="Underline"
                      className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                      onClick={applyUnderline}
                    />
                    <img
                      src={textFormat}
                      alt="Format"
                      className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                    />
                  </div>
                  <div className="flex gap-2 sm:gap-2 lg:gap-5">
                    <img
                      src={paraOne}
                      alt="Left Align"
                      className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                      onClick={alignLeft} // Align Left
                    />
                    <img
                      src={paraTwo}
                      alt="Right Align"
                      className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                      onClick={alignRight} // Align Right
                    />
                    <img
                      src={paraThree}
                      alt="Justify"
                      className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                      onClick={justifyText} // Justify
                    />
                  </div>
                </div>
                <div className="w-1/2 flex items-center justify-end gap-2 sm:gap-3 lg:gap-5">
                  <img
                    src={leftArrow}
                    alt="Undo"
                    className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                    onClick={handleUndo} // Undo
                  />
                  <img
                    src={rightArrow}
                    alt="Redo"
                    className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                    onClick={handleRedo} // Redo
                  />
                  <img
                    src={setting}
                    alt="Settings"
                    className="hover:bg-white/70 p-0 lg:p-2 rounded-full cursor-pointer"
                  />
                </div>
              </div>
            </div>
            <div className="p-3">
              <div
                ref={editorRef}
                contentEditable
                className="opacity-60 outline-none bg-[#091820] text-light text-sm leading-[21px] tracking-[-0.14px] w-full"
                style={{ minHeight: '150px' }}
              />
            </div>
          </div>
          <div className="w-full">
            <button
              disabled={isPending}
              className="btn max-w-[130px] w-full flex items-center justify-center px-3  py-2  gap-2 lg:gap-3 bg-primary text-xs sm:text-sm lg:text-base text-[#of2836] font-medium rounded border border-white border-opacity-30"
            >
              {isPending ? 'Posting...' : 'Post Job'}
            </button>
          </div>
        </form>
      )}

      {/* <PostSuccessfulModal closeModal={handleCloseModal} /> */}
    </section>
  );
}

export default CreateJobPost;
