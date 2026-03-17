<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize" >
        <v-row no-gutters>
            <v-col cols="12">
                <v-row  no-gutters>
                    <v-col cols="12" lg="3" class='px-1 py-1'>
                        <HROrg :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
                    </v-col>

                    <v-col cols="12" lg="3" class='px-1 py-1'>
                        <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('workgroup')" :lstData="wgList" v-model="selectedWg"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="3" class='px-1 py-1'>
                        <BaseDatePicker v-model="selectedMonth" month today outlined :label="$t('month')" class="px-0"></BaseDatePicker>
                    </v-col>
                    <v-col lg="3" cols="12" class='px-1 py-1'>
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="default" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                            <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="onSave" />
                            <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete" />
                        </v-row>
                    </v-col>

                </v-row>
                <v-row no-gutters>
                    <v-col cols="12" lg="6" class='px-1 py-1'>
                        <BaseInput :outlined="true"  :clearable="false"  :label="$t('emp_id')" v-model="selectedEmmId" ></BaseInput>
                    </v-col>

                </v-row>
                <v-row no-gutters>
                    <BaseGridView :headertype="1" ref='idGrid' :height="limitHeight" :header="header1" :editable="true" @cellClick="selectedEmp"></BaseGridView>

                </v-row>
            </v-col>
        </v-row>
    </v-container>  
</template> 


<script>

    import HROrg from '@/components/part/10/controls/hr_organization.vue';
  export default {
    layout: 'default',
    middleware: 'user',

    components: {
        HROrg,
    },

    data: () => ({

        orgList:[],
        wgList :[], 
        header1: [],
        selectedCompany:null,
        selectedEmmId:'',
        selectedMonth:'',
        selectedWg:'',
        selectedOrg:null,
        data:null,
        dso:{
            type: 'grid',
            selpro: "HR_SEL_1031170_INCENTIVE_NB",
            updpro: "HR_UPD_1031170_INCENTIVE_NB",
            elname : ["_rowstatus", "PK", "AMOUNT", "NOTE", "WORK_MON"]
        }
    }),
    
    async created() {
        this.createHeader();

    },

    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },

      limitHeight() { return this.windowHeight - 400 },
    
    },

    mounted() {

    },


    watch: {

    },

    methods: {

        async orgchanged(org_pk, org) {
            if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                this.wgList = await this._getWorkGroup(this.selectedCompany);
              
              
                this.wgList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
                this.selectedWg = 'ALL';
                this.header1 = [
                  { title: ("organization"), field: "ORG_NM", editable: false, type: "", fixed: true },
                  { title: ("emp_id"), field: "EMP_ID", editable: false, type: "",  fixed: true },
                  { title: ("full_name"), field: "FULL_NAME", editable: false, type: "",  fixed: true },
                  { title: ("month"), field: "WORK_MON", editable: false, type: "month",  fixed: true },
                  { title: ("amount"), field: "AMOUNT", editable: false, type: "", fixed: true, format: "###,###,###.##" },
                  { title: ("note"), field: "NOTE", editable: true, type: "",  fixed: true , width: 250},
                  { title: ("close_yn"), field: "CLOSE_YN", editable: true, type: "boolean", width: 100, hidden: true},
                  { title: ("close_dt"), field: "CLOSE_DT", editable: true, type: "date", width: 200, hidden: true},
                ];
            }
        },
        async prepareCommonData(){
            this.orgList = await this._getOrgByUser(this.user.PK);
        },
         
        async createHeader() {
                await this.prepareCommonData();
        },

        async onSearch(){
            let pa = [this.selectedOrg, this.selectedWg, this.selectedMonth, this.selectedEmmId];
            this.dso.para = pa;
            console.log(this.dso);
            this.$refs.idGrid.onSearch(this.dso, true); 
        },
        
        async selectedEmp(datas) {   
             this.data = datas.data;
        },


        onSave(){
            let pa = [this.selectedOrg, this.selectedWg, this.selectedMonth, this.selectedEmmId];
            this.dso.para = pa;
            this.$refs.idGrid.onSave(this.dso);
        },

        onDelete(){
            let pa = [this.selectedOrg, this.selectedWg, this.selectedMonth, this.selectedEmmId];
            this.dso.para = pa;
            this.$refs.idGrid.onDelete(this.dso);
        }
    }
  }
</script>






