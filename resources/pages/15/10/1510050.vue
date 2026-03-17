<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <BaseTabs>
        <BaseTab :name="$t('summary')">
        <v-row class="px-6 py-1">
                <v-col cols='12' lg='3' class="px-2 py-2">
                       <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList" v-model="selectedOrg" 
                            prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                  @click:prepend-inner="openOrgList"> </BaseSelect>  
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-1">
                    <v-row >
                        <v-col cols='12' lg='12' class="px-0 py-0">
                            <v-row class="px-6 py-1">
                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedStartFrom" outlined  :label="$t('start_from')"  ></BaseDatePicker>
                                </v-col>

                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedStartTo" outlined  :label="$t('start_to')"  ></BaseDatePicker> 
                                </v-col>
                            </v-row>    
                        </v-col>
                    </v-row>
                </v-col>

                 <v-col cols='12' lg='3' class="px-2 py-1">
                    <v-row >
                        <v-col cols='12' lg='12' class="px-0 py-0">
                            <v-row class="px-6 py-1">
                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedEndFrom" outlined  :label="$t('end_from')"  ></BaseDatePicker>
                                </v-col>

                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedEndTo" outlined  :label="$t('end_to')"  ></BaseDatePicker> 
                                </v-col>
                            </v-row>    
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-1">
                    <v-row>
                        <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"     @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="excel" :btn_text="$t('excel')"        @onclick="onReport" v-bind:disabled.sync="isProcessing" />
                    </v-row>
                </v-col>
         </v-row>

        <v-row class="px-6 py-0">
            <v-col cols='12' lg='3' class="px-2 py-0">
                <BaseInput :outlined="true"  :clearable="false"  :label="$t('application_no')" v-model="selectedApp_no" ></BaseInput>
            </v-col>

            <v-col cols='12' lg='3' class="px-4 py-0">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('close_yn')" :lstData="closeynList" v-model="selectedCloseyn"  > </BaseSelect>  
            </v-col>

            <v-col cols='12' lg='3' class="px-2 py-0">
            </v-col>

            <v-col cols='12' lg='3' class="px-2 py-0" >
                      <v-row no-gutters>
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="default" medium icon_type="hide_search_panel" :btn_text="$t('hide_detail_recruitment')"  v-if="search_yn" mdi-icon="mdi-arrow-collapse-up" @onclick="openGrdDetail" />
                        <BaseButton btn_type="default" medium icon_type="show_search_panel" :btn_text="$t('show_detail_recruitment')"   v-else mdi-icon="mdi-arrow-collapse-down" @onclick="openGrdDetail" />
                      </v-row>
            </v-col>

         </v-row>


        <v-row no-gutters  >
                <v-col cols="12">
                  <BaseGridView ref='idGridMaster' :headertype="1" :editable="true" :height="limitHeight1" :header="header1" @cellClick="cellClick" 
                                 :id="'idGridMaster'"  :customTables="['THR_REC_REQUEST']" :menu_cd="'1510050'"  ></BaseGridView> 
                </v-col>
        </v-row>

        <v-row no-gutters v-show="search_yn" >
                <v-col cols="12">
                   <BaseGridView ref='idGridDetail' :headertype="1" :editable="true" :height="limitHeight2" :header="header2" ></BaseGridView> 
                </v-col>
        </v-row>
        
       
        </BaseTab>

        <!--============================== RECRUITMENT COST ================================================ -->
        <!--============================== RECRUITMENT COST ================================================ -->
        
         <BaseTab :name="$t('recruitment cost')">
                <v-row class="px-6 py-1">
                <v-col cols='12' lg='3' class="px-2 py-2">
                       <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList" v-model="selectedOrg2" 
                            prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                  @click:prepend-inner="openOrgList2"> </BaseSelect>  
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-1">
                    <v-row >
                        <v-col cols='12' lg='12' class="px-0 py-0">
                            <v-row class="px-6 py-1">
                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedStartFrom2" outlined  :label="$t('start_from')"  ></BaseDatePicker>
                                </v-col>

                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedStartTo2" outlined  :label="$t('start_to')"  ></BaseDatePicker> 
                                </v-col>
                            </v-row>    
                        </v-col>
                    </v-row>
                </v-col>

                 <v-col cols='12' lg='3' class="px-2 py-1">
                    <v-row >
                        <v-col cols='12' lg='12' class="px-0 py-0">
                            <v-row class="px-6 py-1">
                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedEndFrom2" outlined  :label="$t('end_from')"  ></BaseDatePicker>
                                </v-col>

                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedEndTo2" outlined  :label="$t('end_to')"  ></BaseDatePicker> 
                                </v-col>
                            </v-row>    
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-1">
                    <v-row>
                        <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"     @onclick="onSearch2" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"     @onclick="onSave2" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="excel" :btn_text="$t('excel')"        @onclick="onReport" v-bind:disabled.sync="isProcessing" />
                    </v-row>
                </v-col>
         </v-row>

        <v-row class="px-6 py-0">
            <v-col cols='12' lg='3' class="px-2 py-0">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('recruitment_request')" :lstData="recreqList" v-model="selectedRecReq2"  > </BaseSelect>  
            </v-col>

            <v-col cols='12' lg='3' class="px-4 py-0">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('close_yn')" :lstData="closeynList" v-model="selectedCloseyn2"  > </BaseSelect>  
            </v-col>

            <v-col cols='12' lg='3' class="px-4 py-0">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('position')" :lstData="posList" v-model="selectedPos2"  > </BaseSelect>  
            </v-col>
         </v-row>

          <BaseGridView ref='idGridRecCost' :headertype="1" :editable="true" :height="limitHeight3" :header="header3" ></BaseGridView> 
         </BaseTab>

         <!--============================== RECRUITMENT STATUS ================================================ -->
        <!--============================== RECRUITMENT STATUS ================================================ -->
        
         <BaseTab :name="$t('recruitment status')">
             <v-row class="px-6 py-1">
                <v-col cols='12' lg='3' class="px-2 py-2">
                       <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList" v-model="selectedOrg3" 
                            prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                  @click:prepend-inner="openOrgList3"> </BaseSelect>  
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-1">
                    <v-row >
                        <v-col cols='12' lg='12' class="px-0 py-0">
                            <v-row class="px-6 py-1">
                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedStartFrom3" outlined  :label="$t('start_from')"  ></BaseDatePicker>
                                </v-col>

                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedStartTo3" outlined  :label="$t('start_to')"  ></BaseDatePicker> 
                                </v-col>
                            </v-row>    
                        </v-col>
                    </v-row>
                </v-col>

                 <v-col cols='12' lg='3' class="px-2 py-1">
                    <v-row >
                        <v-col cols='12' lg='12' class="px-0 py-0">
                            <v-row class="px-6 py-1">
                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedEndFrom3" outlined  :label="$t('end_from')"  ></BaseDatePicker>
                                </v-col>

                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedEndTo3" outlined  :label="$t('end_to')"  ></BaseDatePicker> 
                                </v-col>
                            </v-row>    
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-1">
                    <v-row>
                        <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')"     @onclick="onSearch3" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"     @onclick="onSave3" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" icon_type="excel" :btn_text="$t('excel')"        @onclick="onReport" v-bind:disabled.sync="isProcessing" />
                    </v-row>
                </v-col>
         </v-row>

        <v-row class="px-6 py-0">
            <v-col cols='12' lg='3' class="px-2 py-0">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('recruitment_request')" :lstData="recreqList" v-model="selectedRecReq3"  > </BaseSelect>  
            </v-col>

            <v-col cols='12' lg='3' class="px-4 py-0">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('close_yn')" :lstData="closeynList" v-model="selectedCloseyn3"  > </BaseSelect>  
            </v-col>

            <v-col cols='12' lg='3' class="px-4 py-0">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('position')" :lstData="posList" v-model="selectedPos3"  > </BaseSelect>  
            </v-col>
         </v-row>

          <BaseGridView ref='idGridRecStatus' :headertype="1" :editable="true" :height="limitHeight4" :header="header4" ></BaseGridView> 
         </BaseTab>

    </BaseTabs>

     <OrganizationDialog ref="orgDialog" :height="400" @callback="callbackOrg"></OrganizationDialog>
     <OrganizationDialog ref="orgDialog2" :height="400" @callback="callbackOrg2"></OrganizationDialog>
     <OrganizationDialog ref="orgDialog3" :height="400" @callback="callbackOrg3"></OrganizationDialog>

    </v-container>
</template>






<script>
   
import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
   

export default {
        layout: 'default',
        middleware: 'user',

        components: {
             OrganizationDialog
        },

        data: () => ({

            companyList: [],
            selectedCompany:'',

            search_yn:false,
            //showDetailyn:true,

            header1:[],
            header2:[],
            header3:[],
            header4:[],
            
            orgList:[],
            selectedOrg:'',

           closeynList:[],
           selectedCloseyn:'',

            selectedApp_no:'',

            selectedStartFrom:'',
            selectedStartTo:'',
            selectedEndFrom:'',
            selectedEndTo:'',

            selectedTHR_REC_REQUEST_PK:null,

            selectedOrg2:'',
            selectedStartFrom2:'',
            selectedStartTo2:'',
            selectedEndFrom2:'',
            selectedEndTo2:'',
            recreqList:[],
            selectedRecReq2:'',
            selectedCloseyn2:'',
            posList:[],
            selectedPos2:'',


            selectedOrg3:'',
            selectedStartFrom3:'',
            selectedStartTo3:'',
            selectedEndFrom3:'',
            selectedEndTo3:'',
            selectedRecReq3:'',
            selectedCloseyn3:'',
            selectedPos3:'',



             allowanceList:[],
            


        }),

        

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },

            limitHeight1() { return this.windowHeight - 400 },
            limitHeight2() { return this.windowHeight - 350 },
            limitHeight3() { return this.windowHeight - 350 },

        },

        created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.getOrgList() ;
            this.prepareCommonData();
            
        },



        methods: {

            async prepareCommonData() {
                
                this.selectedCompany = this.user.TCO_COMPANY_PK;
                let parentCodes = ["HR0145","HR0157", "HR0008"] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );

                this.closeynList.unshift({ CODE:'N', NAME:this.$t("No") });
                this.closeynList.unshift({ CODE:'Y', NAME:this.$t("Yes") });
                this.closeynList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                this.allowanceList = listCommonCode[1];

                this.posList = listCommonCode[2];
                this.posList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                let dso =  {type: 'grid', selpro: 'HR_1510050_REC_REQ_LIST'};
                const result = await this._dsoCall(dso, 'select', true);
                if(result) {
                     this.recreqList = result;
                     }
                
                this.recreqList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

               
                this.createHeader();
                

            },

            async getOrgList() 
                {
                    this.orgList = await this._getOrgByUser(this.user.PK); 
                    this.selectedOrg = this.orgList.length > 0 ?  this.orgList[0].PK : this.selectedOrg;
                    this.selectedOrg2 = this.orgList.length > 0 ?  this.orgList[0].PK : this.selectedOrg2;
                    this.selectedOrg3 = this.orgList.length > 0 ?  this.orgList[0].PK : this.selectedOrg3;
                
                },

            async createHeader() {

                this.header1 = [
                    { title: ("applicant_no"), field: "APP_NO", editable: false, type: "" , fixed: true, width:150},
                    { title: ("applicant"), field: "APPLICANT", editable: false, type: "" , fixed: true, width:200},
                    { title: ("approver"), field: "APPROVER", editable: false, type: "" , fixed: true, width:200},
                    { title: ("organization"), field: "ORG_NM", editable: false, type: "" , fixed: true, width:200},
                    { title: ("employee(s)"), field: "REC_NUM", editable: true, type: "", width:100 },
                    { title: ("period"), field: "PERIOD", editable: true,type: "" , width:100},
                    { title: ("start_date"), field: "FROM_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT  },
                    { title: ("end_date"), field: "TO_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT  },
                    { title: ("app_num"), field: "APP_NUM", editable: true, type: "" },
                    { title: ("ITV_num"), field: "ITV_NUM", editable: true, type: ""   },
                    { title: ("pass_num(s)"), field: "PASS_NUM", editable: true, type: "" },
                    { title: ("emp_num"), field: "EMP_NUM", editable: true, type: "" },
                    { title: ("fee_total"), field: "TOTAL_COST", editable: true, type: "", format: "###,###,###.##"},
                    { title: ("description"), field: "NOTE", editable: true, type: "", width:200 },
                    
                ];

               this.header2 = [
                    { title: ("oraganization"), field: "ORG_NM", editable: false, type: "" , fixed: true, width:150},
                    { title: ("employee(s)"), field: "REQ_NUM", editable: false, type: "" , fixed: true, width:200},
                    { title: ("position"), field: "POSITION", editable: false, type: "" , fixed: true, width:200},
                    { title: ("education"), field: "EDUCATION", editable: false, type: "" , fixed: true, width:200},
                    { title: ("experience"), field: "EXPERIENCE_YEAR", editable: true, type: "", width:100 },
                    { title: ("language"), field: "LANGUAGES", editable: true,type: "" , width:100},
                    { title: ("app_num"), field: "APP_NUM", editable: true, type: ""  },
                    { title: ("ITV_num"), field: "ITV_NUM", editable: true, type: ""  },
                    { title: ("pass_num(s)"), field: "PASS_NUM", editable: true, type: "" },
                    { title: ("emp_num"), field: "EMP_NUM", editable: true, type: "" },
                    { title: ("fee_total"), field: "COST_TOTAL", editable: true, type: "", format: "###,###,###.##"},
                    { title: ("close_yn"), field: "CLOSE_YN", editable: true, type: "boolean"},
                    { title: ("date_close"), field: "CLOSE_DT", editable: true, width:150, type: "date", format: this.curLang.DATE_FORMAT},
                    { title: ("description"), field: "REMARK", editable: true, type: "", width:200 },
                    
                ]; 

                 this.header3 = [
                    { title: ("recruitment_name"), field: "RECRUITMENT_NAME", editable: false, type: "" , fixed: true, width:350},
                    { title: ("oraganization"), field: "ORG_NM", editable: false, type: "" , fixed: true, width:200},
                    { title: ("employee(s)"), field: "REQ_NUM", editable: false, type: "" , fixed: true, width:200},
                    { title: ("position"), field: "POSITION", editable: false, type: "" , fixed: true, width:200},
                    { title: ("start_dt"), field: "FROM_DT", editable: true,  width:150 , type: "date"  ,editable: true, format: this.curLang.DATE_FORMAT},
                    { title: ("end_dt"), field: "TO_DT", editable: true, width:150, type: "date"  ,editable: true, format: this.curLang.DATE_FORMAT},

                ]; 

                this.allowanceList.forEach((x, idx) => {
                        if (x.NUM1 === '1') {
                            this.header3.push({ title: x.NAME, field: "COST" + (x.CODE.replace("C", "")), type: "", editable: true, format: "###,###,###.##" });
                        }
                    });

                this.header3.push({ title: ("cost_total"),  field: "TOTAL_COST",  type: "",editable: true, format: "###,###,###.##"});
                this.header3.push( { title: ("close_yn" ),  field: "CLOSE_YN",  type: "boolean"  ,editable: true} );
                this.header3.push( { title: ("date_close" ),  field: "CLOSE_DT",  type: "date"  ,editable: true, format: this.curLang.DATE_FORMAT} );
                this.header3.push({ title: ("description"),  field: "REMARK",  type: "",editable: true});

                this.header4 = [
                    { title: ("recruitment_name"), field: "RECRUITMENT_NAME", editable: false, type: "" , fixed: true, width:350},
                    { title: ("oraganization"), field: "ORG_NM", editable: false, type: "" , fixed: true, width:200},
                    { title: ("employee(s)"), field: "REQ_NUM", editable: false, type: "" , fixed: true, width:200},
                    { title: ("position"), field: "POSITION", editable: false, type: "" , fixed: true, width:200},
                    { title: ("start_dt"), field: "FROM_DT", editable: false,  width:150 , type: "date"  ,editable: true, format: this.curLang.DATE_FORMAT},
                    { title: ("end_dt"), field: "TO_DT", editable: false, width:150, type: "date"  ,editable: true, format: this.curLang.DATE_FORMAT},
                    { title: ("close_yn" ),  field: "CLOSE_YN",  type: "boolean"  ,editable: true} ,
                    { title: ("date_close" ),  field: "CLOSE_DT", width:150, type: "date"  ,editable: true, format: this.curLang.DATE_FORMAT}

                ]; 
                

            },


            async onSearch() {
                this.selectedTHR_REC_REQUEST_PK=null;
                const dsoManage= {
                    type: 'grid',
                    selpro: 'HR_1510050_SEL_REC_MASTER',
                };    
               
                let pa = [this.selectedOrg, this.selectedCloseyn, this.selectedApp_no,this.selectedStartFrom, this.selectedStartTo,
                            this.selectedEndFrom,this.selectedEndTo];            
                dsoManage.para = pa;     
                this.$refs.idGridMaster.onSearch(dsoManage);
            },
 
           

            async onSearch2() {
                
                const dsoManage= {
                    type: 'grid',
                    selpro: 'HR_1510050_SEL_RECRUIT',
                };    
               
                let pa = [this.selectedOrg2, this.selectedCloseyn2, this.selectedRecReq2,this.selectedPos2, 
                            this.selectedEndFrom2,this.selectedStartTo2,
                            this.selectedEndFrom2,this.selectedEndTo2];    

                dsoManage.para = pa;     
                this.$refs.idGridRecCost.onSearch(dsoManage);
            },

             async onSave2() {
                const dsoManage= {
                        type: 'grid',
                        selpro: 'HR_1510050_SEL_RECRUIT',
                        updpro: 'HR_1510050_UPD_RECRUIT',
                        elname: [
                            "_rowstatus", "PK", "COST1",  "COST2",  "COST3",  "COST4",  "COST5",  "COST6",  "COST7",  "COST8",  "COST9",  "COST10", 
                        ],
                    };    

                let pa = [this.selectedOrg2, this.selectedCloseyn2, this.selectedRecReq2,this.selectedPos2, 
                            this.selectedEndFrom2,this.selectedStartTo2,
                            this.selectedEndFrom2,this.selectedEndTo2];             

                dsoManage.para = pa;
                await this.$refs.idGridRecCost.onSave(dsoManage);
            },


            async onSearch3() {
                
                const dsoManage= {
                    type: 'grid',
                    selpro: 'HR_1510050_SEL_REC_CLOSE',
                };    
               
                let pa = [this.selectedOrg3, this.selectedCloseyn3, this.selectedRecReq3,this.selectedPos3, 
                            this.selectedEndFrom3,this.selectedStartTo3,
                            this.selectedEndFrom3,this.selectedEndTo3];    

                dsoManage.para = pa;     
                this.$refs.idGridRecStatus.onSearch(dsoManage);
            },

             async onSave3() {
                const dsoManage= {
                        type: 'grid',
                        selpro: 'HR_1510050_SEL_REC_CLOSE',
                        updpro: 'HR_1510050_UPD_REC_CLOSE',
                        elname: [
                            "_rowstatus", "PK", "CLOSE_YN"
                        ],
                    };    

                let pa = [this.selectedOrg3, this.selectedCloseyn3, this.selectedRecReq3,this.selectedPos3, 
                            this.selectedEndFrom3,this.selectedStartTo3,
                            this.selectedEndFrom3,this.selectedEndTo3];  

                dsoManage.para = pa;
                await this.$refs.idGridRecStatus.onSave(dsoManage);
            },



            openOrgList(){
                    this.$refs.orgDialog.dialogIsShow = true;
                },

            callbackOrg(data) {
                if(data) {
                    this.selectedOrg = data.PK;
                }
            },


            openOrgList2(){
                    this.$refs.orgDialog2.dialogIsShow = true;
                },

            callbackOrg2(data) {
                if(data) {
                    this.selectedOrg2 = data.PK;

                }
            },

            openOrgList3(){
                    this.$refs.orgDialog3.dialogIsShow = true;
                },

            callbackOrg3(data) {
                if(data) {
                    this.selectedOrg3 = data.PK;
                }
            },


            openGrdDetail(){
                    this.search_yn = !this.search_yn;
                },


            async cellClick(data){
                if(data.data) {
                    this.selectedTHR_REC_REQUEST_PK= data.data.PK;
                    await this.getDetail();
                }
            },

             async getDetail(){
                const dso = {
                type: 'grid',
                selpro: 'HR_1510050_SEL_REC_DETAIL',
                para: [ this.selectedTHR_REC_REQUEST_PK]
                }

                this.$refs.idGridDetail.onSearch(dso);

            },


            onReport(){},


        }


    }
</script>
