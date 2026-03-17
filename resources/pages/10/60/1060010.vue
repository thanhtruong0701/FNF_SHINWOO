<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">
        <v-row align="center" class="px-2 py-2" no-gutters>
            <v-col cols="12" class="px-1 py-1">
                <v-row no-gutters>
                    <v-col cols="2" class="px-1">
                        <BaseInput :outlined="true" :clearable="false"  :label="$t('Subject ID/Name')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>     
                    </v-col>  
                    <v-col cols="2" class=" px-1" >
                        <BaseInput :outlined="true" :clearable="false"  :label="$t('Search By Time')" v-model="searchByTime" @keyPressEnter="onSearch"  ></BaseInput>     
                    </v-col>  
                    <v-col cols="3" class=" px-1" >
                        <v-row no-gutters>
                            <v-col cols="6">
                                <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('From_Date')"   ></BaseDatePicker>
					        </v-col>
                            <v-col cols="6"  class="px-1" >
                                <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('To_Date')" ></BaseDatePicker>
					        </v-col>
                        </v-row>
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
                <v-row no-gutters>
                    <v-col cols="3" class=" py-1">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="ReportList" v-model="selectedReport"  class="d-flex justify-start pl-1 pr-2 py-1"> </BaseSelect>
                    </v-col>
                    <v-col cols="1" class="px-1 py-3">
                        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onReport" v-bind:disabled.sync="isProcessing"  class="d-flex justify-end px-1 py-1"/>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>
                             <v-row align="center" class="px-2" no-gutters>
          <BaseGridView ref='idGrid' :headertype="1"
            :editable="true" :multiselect='true'
            :height="limitHeight"
            :header="header1"
          ></BaseGridView>
        </v-row>
    </v-container>
    </template>
    
      
    <script>
    
    export default {
        layout: 'default',
        middleware: 'user',
    
        components: {
        },
    
        data: () => ({
            selectedCompany:null,
            searchText: null,
            searchByTime: null,
            selectedFromDate: null,
            selectedToDate:null,
            selectedReport:null,
            ReportList:[],
            header1:[],
            dso: {
                type: 'grid',
                selpro: 'HR_SEL_1060010_SUBJECT',
                updpro: 'HR_UPD_1060010_SUBJECT',
                elname: [
                    "_rowstatus","PK", "SUBJECT_ID", "SUBJECT_NAME", "TRAIN_TIME", "START_DT", "END_DT", "NOTE"
                ],
            },
          
          
        }),
    
    
        watch:{
        
    
          
        },
    
        created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.createHeader();
            let reportjs = require("./js/1060010.js");
        if(!!reportjs) {
            Object.assign(this, reportjs.default);
        }
            
        },
    
        computed: {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return 410 }
            
    
        },
    
        methods: {
    
            
            async createHeader() {
                this.prepareCommonData();
            },
            async prepareCommonData() {
                this.ReportList = await this._getReportList('1060010','SUBJECT_ENTRY', this.selectedCompany);
                this.orgchanged();
            },
            async orgchanged(org_pk, org)
            {
                this.header1 = [
                    { title: ("PK"),                field: "PK",                editable: false,   hidden:true,     type: "",                   },
                    { title: ("Subject ID"),        field: "SUBJECT_ID",        editable: true,                     type: "",       width:150,  },
                    { title: ("Subject Name"),      field: "SUBJECT_NAME",      editable: true,                     type: "",       width:200,  },
                    { title: ("Trainning Time"),    field: "TRAIN_TIME",        editable: true,                     type: "",       width:150,  },
                    { title: ("Start Date"),        field: "START_DT",          editable: true,                     type: "date",   width:150,  },
                    { title: ("End Date"),          field: "END_DT",            editable: true,                     type: "date",   width:150,  },
                    { title: ("Note"),              field: "NOTE",              editable: true,                     type: "",       width:250,  },

                ];
            },

            getParameter(){
            let para = [ 
                this.searchText, this.searchByTime, this.selectedFromDate, this.selectedToDate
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

            async onReport() {
                this.isPrinting = true;
                let reportInfo = this.ReportList.find((x) => x.CODE === this.selectedReport);
                let pa = [ this.searchText, this.searchByTime, this.selectedFromDate, this.selectedToDate];
                await this.print(this, reportInfo,pa);
                this.isPrinting = false;
            },
          
    
       
    
    
    
        }
    }
    </script>
    