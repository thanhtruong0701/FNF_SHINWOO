<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row class="px-6 py-2">
                <v-col cols='12' lg='3' class="px-2 py-1">
                      <BaseInput :outlined="true"  :clearable="false"  :label="$t('app_name_id')" v-model="selectedSearchText" ></BaseInput>
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-1">
                       <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('sex')" :lstData="sexList" v-model="selectedSex"  > </BaseSelect>  
                </v-col>

               <v-col cols='12' lg='3' class="px-2 py-0">
                    <v-row >
                        <v-col cols='12' lg='12' class="px-0 py-0">
                            <v-row class="px-6 py-1">
                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedBirthFrom" outlined  :label="$t('birthday_from')"  ></BaseDatePicker>
                                </v-col>

                                <v-col cols='12' lg='6' class="px-2 py-0">
                                    <BaseDatePicker null v-model="selectedBirthTo" outlined  :label="$t('birthday_to')"  ></BaseDatePicker> 
                                </v-col>
                            </v-row>    
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols='12' lg='3' class="px-2 py-0">
                    <v-row>
                        <v-spacer></v-spacer>
                            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('')"     @onclick="onSearch" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon"  icon_type="add" :btn_text="$t('')"     @onclick="onAdd" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon"  icon_type="save" :btn_text="$t('')"     @onclick="onSave" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon"  icon_type="delete" :btn_text="$t('')"     @onclick="onDelete" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="icon"  icon_type="excel" :btn_text="$t('')"     @onclick="onReport" v-bind:disabled.sync="isProcessing" />
                    </v-row>
                </v-col>
         </v-row>


    <BaseGridView ref='idGrid' :headertype="1" :editable="true" :height="limitHeight" :header="header1" ></BaseGridView>   
    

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

            header1:[],
            selectedBirthFrom:'',
            selectedBirthTo:'',

            selectedSearchText:'',
            sexList:[],
            sexList1:[],
            selectedSex:'',

            placeIDList:[],
            selectedPlaceID:'',

            // PK:'',
            // _rowstatus:'',

              

        }),

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 260 },

        },

        created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.getOrgList() ;
            this.prepareCommonData();
            
        },



        methods: {

            async prepareCommonData() {
                
                this.selectedCompany = this.user.TCO_COMPANY_PK;
                let parentCodes = ["HR0145","HR0157","HR0007","HR0014"] ;
                let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );

                this.sexList1 = listCommonCode[2];
                this.sexList = listCommonCode[2];
                this.sexList.unshift({ CODE:'ALL', NAME:this.$t("Select_All") });

                this.placeIDList = listCommonCode[3];

                this.createHeader();

            },

            async getOrgList() 
                {
                    this.orgList = await this._getOrgByUser(this.user.PK); 
                    this.selectedOrg = this.orgList.length > 0 ?  this.orgList[0].PK : this.selectedOrg;
                

                },

            async createHeader() {

                this.header1 = [
                    { title: ("full_name"), field: "FULL_NAME", editable: true, type: "" , fixed: true  ,width:200 },
                    { title: ("birth_dt"), field: "BIRTH_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT , fixed: true  ,width:200},
                    { title: ("sex"), field: "SEX", editable: true, type: "list"  ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.sexList1 }, fixed: true  ,width:200},
                    { title: ("person_ID"), field: "PERSON_ID", editable: true, type: "" , fixed: true  ,width:200},
                    { title: ("issues_dt"), field: "ISSUE_DT", editable: true, type: "date", format: this.curLang.DATE_FORMAT   ,width:200},
                    { title: ("place_of_ID"), field: "PLACE_PER_ID", editable: true,type: "list"   ,datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.placeIDList } ,width:200 },
                    { title: ("address"), field: "ADDRESS", editable: true, type: "" ,width:200 },
                    { title: ("supplier"), field: "COMPANY", editable: true, type: "" ,width:200 },
                    { title: ("reason"), field: "REASON", editable: true, type: "" ,width:200 },
                    { title: ("description"), field: "NOTE", editable: true, type: ""  ,width:200  },
                ];

            },

            async onAdd(){
                    let newData = { PK: new Date(), _rowstatus: 'i' };
                    this.$refs.idGrid.onAdd(newData);
                },


            async onSearch() {

                const dso= {
                        type: 'grid',
                        selpro: 'HR_1510060_SEL_BLOCK_LIST',
                    };   
               
                let pa = [this.selectedSearchText, this.selectedSex, this.selectedBirthFrom, this.selectedBirthTo];            
                dso.para = pa;    
                this.$refs.idGrid.onSearch(dso);
            },

            async onSave(){

                const dso= {
                        type: 'grid',
                        selpro: 'HR_1510060_SEL_BLOCK_LIST',
                        updpro: 'HR_1510060_UPD_BLOCK_LIST',
                        elname: [
                            "_rowstatus", "PK", "FULL_NAME","BIRTH_DT","SEX","PERSON_ID","ISSUE_DT","PLACE_PER_ID","ADDRESS","COMPANY","REASON","NOTE"
                        ],
                        requirecol:[ "FULL_NAME"]
                    };   
               
                let pa = [this.selectedSearchText, this.selectedSex, this.selectedBirthFrom, this.selectedBirthTo];            
                dso.para = pa;    
                await this.$refs.idGrid.onSave(dso, false);
            },

            async onDelete(){
                const dso= {
                        type: 'grid',
                        selpro: 'HR_1510060_SEL_BLOCK_LIST',
                        updpro: 'HR_1510060_UPD_BLOCK_LIST',
                        elname: [
                            "_rowstatus", "PK", "FULL_NAME","BIRTH_DT","SEX","PERSON_ID","ISSUE_DT","PLACE_PER_ID","ADDRESS","COMPANY","REASON","NOTE"
                        ],
                        requirecol:[ "FULL_NAME"]
                    };   
               
                let pa = [this.selectedSearchText, this.selectedSex, this.selectedBirthFrom, this.selectedBirthTo];            
                dso.para = pa;
                this.$refs.idGrid.onDelete(dso, false);
            },

           
             openOrgList(){
                    this.$refs.orgDialog.dialogIsShow = true;
                },

             callbackOrg(data) {
                if(data) {
                    this.selectedOrg = data.PK;
                }
            },


            onReport(){},




        }


    }
</script>
