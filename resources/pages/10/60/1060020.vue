<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">
        <v-row align="center" class="px-2 py-2" no-gutters>
            <v-col cols="12" class="px-1 py-1">
                <v-row no-gutters>
                    <v-col cols="3"  class="px-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('Category')" :lstData="lstCategory" v-model="selectedCategory"> </BaseSelect>
                    </v-col>
                    <v-col cols="2"  class="px-1">
                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('Train Type')" :lstData="lstTrainType" v-model="selectedTrainType"> </BaseSelect>
                    </v-col>
                    <v-col cols="2"  class="px-1">
                        <BaseInput :outlined="true"   :label="$t('Course ID/Name')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>     
                    </v-col>
                    <v-col cols="5" class="px-1 py-1">
                        <v-row no-gutters>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"      @onclick="onSearch" />
                            <BaseButton btn_type="default" icon_type="add" :btn_text="$t('addnew')"         @onclick="onAdd" />
                            <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')"      @onclick="onDelete" />
                            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"          @onclick="onSave" />
                        </v-row>
                    </v-col>
                </v-row>
                <v-row no-gutters class=" py-1">
                    <v-col cols="3" >
                        <v-row no-gutters>
                            <v-col cols="6" class="px-1">
                                <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('From_Date')"   ></BaseDatePicker>
					        </v-col>
                            <v-col cols="6" class="px-1">
                                <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('To_Date')"   ></BaseDatePicker>
					        </v-col>
                        </v-row>
                    </v-col>  
                </v-row>
            </v-col>
        </v-row>
        <v-row align="center" class="px-2" no-gutters>
          <BaseGridView ref='idGrid' :headertype="1"
            :editable="true" :multiselect='true'
            :height="limitHeight"
            :header="header1"
            @cellDblClick="onShowPopup"
          ></BaseGridView>
        </v-row>
        <hr-course-id ref="popupCourseId" :employee="selectedRow" @callBackData="callBackCourseId"></hr-course-id>
    </v-container>
    </template>
    
      
    <script>
    import HRCourseId from '@/components/part/10/60/1060020_course_id';
    
    export default {
        layout: 'default',
        middleware: 'user',
    
        components: {
            'hr-course-id': HRCourseId,
        },
    
        data: () => ({
            selectedCompany:null,
            selectedCategory:'ALL',
            selectedTrainType:'ALL',
            searchText:null,
            selectedFromDate:null,
            selectedToDate:null,

            lstTrainType:[],
            lstCategory:[],
            subject_List:[],
            lstw_m:[],
            lstm_p:[],
            lstcategory:[],
            lstgrade:[],
            header1:[],
            dso: {
                type: 'grid',
                selpro: 'HR_SEL_1060020_TRAIN_COUR',
                updpro: 'HR_UPD_1060020_TRAIN_COUR',
                elname: [
                    "_rowstatus","APPROVED_YN", "PK", "WM_TYPE", "MP", "THR_SUBJECT_PK","TCO_ORG_PK", "CATEGORY", "TRAIN_TYPE","COURSE_ID","REV","COURSE_NAME","GRADE_TYPE","BASIC_TRAINING_YN","LEGAL_TRAINING_YN",
                    "POS_TYPE","TRAIN_TIME","MAX_TRAINEE","TRAIN_COST","START_DT","END_DT","TRAIN_INSTITUTION","LOCATIONAL","COURSE_LNAME","COURSE_KNAME","DESCRIPTION","TRAINING_PRIORITY","THR_SUBJECT_P","FULL_NAME","APPROVED_DATE","STATUS"
                ],
            },
           
          
          
        }),
    
    
        watch:{
        
    
          
        },
    
        created() {
            this.createHeader();
            
        },
    
        computed: {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return 430 }
            
    
        },
    
        methods: {
    
            
            async createHeader() {
                this.prepareCommonData();
            },
            async prepareCommonData() {
                this.orgchanged();
            },
            async orgchanged(org_pk, org)
            {
                let parentCodes = [
                    "HR0078","HR0168"
                ] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);
                this.lstCategory = listCommonCode[0];
                this.lstTrainType = listCommonCode[1];

                this.lstCategory.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
                this.lstTrainType.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

                //Grid List 
                const dsoSubjectList = {
                    type: 'grid',
                    selpro: 'HR_SEL_1060020_SUBJECT_NM',
                };
                this.subject_List = await this._dsoCall(dsoSubjectList, 'select', false);

                const dsoW_M = {
                    type: 'grid',
                    selpro: 'HR_SEL_1060020_WM',
                };
                this.lstw_m = await this._dsoCall(dsoW_M, 'select', false);

                const dsoM_P = {
                    type: 'grid',
                    selpro: 'HR_SEL_1060020_MP',
                };
                this.lstm_p = await this._dsoCall(dsoM_P, 'select', false);

                const dsoCategory = {
                    type: 'grid',
                    selpro: 'HR_SEL_1060020_CATEGORY',
                };
                this.lstcategory = await this._dsoCall(dsoCategory, 'select', false);

                const dsoTrain_Type = {
                    type: 'grid',
                    selpro: 'HR_SEL_1060020_TRAINTYPE',
                };
                this.lsttraintype = await this._dsoCall(dsoTrain_Type, 'select', false);

                const dsoGrade = {
                    type: 'grid',
                    selpro: 'HR_SEL_1060020_GRADE',
                };
                this.lstgrade = await this._dsoCall(dsoGrade, 'select', false);

                this.header1 = [
                    { title: ("_Approved YN"),      field: "APPROVED_YN",       editable: false,   hidden:true,     type: "",                       },
                    { title: ("_PK"),               field: "PK",                editable: false,   hidden:true,     type: "",                       },
                    { title: ("W/M"),               field: "WM_TYPE",           editable: true,                     type: "list",       width:100, alignment: 'center',datasource: { KEY: 'CODE', VALUE:'CODE_NM', data: this.lstw_m} },
                    { title: ("M(1)/P(2)"),         field: "MP",                editable: true,                     type: "list",       width:100, alignment: 'rigth' ,datasource: { KEY: 'CODE', VALUE:'CODE_NM', data: this.lstm_p} },
                    { title: ("Subject Name"),      field: "THR_SUBJECT_PK",    editable: true,                     type: "list",       width:200,  datasource: { KEY: 'PK', VALUE:'VALUE', data: this.subject_List}  },
                    { title: ("_Department"),       field: "TCO_ORG_PK",        editable: false,   hidden:true,     type: "",                       },
                    { title: ("Category"),          field: "CATEGORY",          editable: true,                     type: "list",       width:150 ,datasource: { KEY: 'CODE', VALUE:'CODE_NM', data: this.lstCategory}  },
                    { title: ("Train Type"),        field: "TRAIN_TYPE",        editable: true,                     type: "list",       width:150 ,datasource: { KEY: 'CODE', VALUE:'CODE_NM', data: this.lsttraintype}  },
                    { title: ("Course ID"),         field: "COURSE_ID",         editable: true,                     type: "popup",      width:100,  },
                    { title: ("Rev"),               field: "REV",               editable: true,                     type: "text",       width:80,  },
                    { title: ("Course Name"),       field: "COURSE_NAME",       editable: true,                     type: "text",       width:200,  },
                    { title: ("Grade"),             field: "GRADE_TYPE",        editable: true,                     type: "list",       width:150 ,datasource: { KEY: 'CODE', VALUE:'CODE_NM', data: this.lstgrade}  },
                    { title: ("Basic Training"),    field: "BASIC_TRAINING_YN", editable: true,                     type: "checkbox",   width:150,  },
                    { title: ("Legal Training"),    field: "LEGAL_TRAINING_YN", editable: true,                     type: "checkbox",   width:150,  },
                    { title: ("_Position"),         field: "POS_TYPE",          editable: false,   hidden:true,     type: "",                       },
                    { title: ("Training(Min)"),     field: "TRAIN_TIME",        editable: true,                     type: "text",       width:150,  },
                    { title: ("Min Trainee"),       field: "MAX_TRAINEE",       editable: true,                     type: "text",       width:150,  },
                    { title: ("Training Budget"),   field: "TRAIN_COST",        editable: true,                     type: "text",       width:150,  },
                    { title: ("Start Date"),        field: "START_DT",          editable: true,                     type: "date",       width:150,  },
                    { title: ("End Date"),          field: "END_DT",            editable: true,                     type: "date",       width:150,  },
                    { title: ("Insitution"),        field: "TRAIN_INSTITUTION", editable: true,                     type: "text",       width:200,  },
                    { title: ("Location"),          field: "LOCATIONAL",        editable: true,                     type: "text",       width:250,  },
                    { title: ("_course_lname"),     field: "COURSE_LNAME",      editable: false,   hidden:true,     type: "",                       },
                    { title: ("_course_fname"),     field: "COURSE_FNAME",      editable: false,   hidden:true,     type: "",                       },
                    { title: ("Description"),       field: "DESCRIPTION",       editable: true,                     type: "text",       width:200,  },
                    { title: ("Priority"),          field: "TRAINING_PRIORITY", editable: true,                     type: "text",       width:150,  },
                    { title: ("Subject"),           field: "THR_SUBJECT_P",     editable: true,                     type: "list",       width:200 ,  datasource: { KEY: 'PK', VALUE:'VALUE', data: this.subject_List}   },
                    { title: ("Approver"),          field: "FULL_NAME",         editable: false,                    type: "",           width:150,  },
                    { title: ("Approved Date"),     field: "APPROVED_DATE",     editable: false,                    type: "",           width:150,  },
                    { title: ("Status"),            field: "STATUS",            editable: false,                    type: "",           width:150,  },
                    
                    
                ];
            },

            getParameter()
            {
                let para = [ 
                    this.selectedCategory, this.selectedTrainType, this.searchText, this.selectedFromDate, this.selectedToDate
                ];
                return para;
            },
    
            async onSearch() {
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onSearch(this.dso);
            },
            async onAdd() {
                let newData = { PK: new Date(), _rowstatus: 'i' };
                this.$refs.idGrid.onAdd(newData);
            },

            async onDelete() {
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onDelete(this.dso);
            },
            async onSave() {
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onSave(this.dso);
            },

            onShowPopup(data) {
            this.selectedRow = data.data;

            if (data.column.datafield === 'COURSE_ID') {
                this.$refs.popupCourseId.dialogIsShow = true;
            }
        },

        callBackCourseId(data) {
            this.$refs.idGrid.setCellSelected('COURSE_ID', data.CODE_NM);
        },


          
    
       
    
    
    
        }
    }
    </script>
    