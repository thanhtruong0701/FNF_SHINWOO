<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,70)">
            <HROrg colspan="3" :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
            <BaseSelect colspan="3" :outlined="true" :label="$t('nation')" v-model="selectedNation" :lstData="lstNation" item-text="NAME" item-value="CODE"   />
            <BaseSelect colspan="3" :outlined="true" :label="$t('status')" v-model="selectedStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE"   />
            <GwFlexBox colspan="3"  class="py-1" justify="end">
                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
                <BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onAdd"/>
                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onProcessConfirm('DELETE', onDelete)"/>
            </GwFlexBox>

            <BaseSelect colspan="3" :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType" :lstData="lstEmpType" item-text="NAME" item-value="CODE"   />
            <BaseInput  colspan="6" :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>
            <GwFlexBox colspan="3"  class="py-1" justify="end"  v-show="lstReport.length > 0">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="lstReport" v-model="selectedReport" > </BaseSelect>
                <v-progress-circular  color="blue darken-1"  indeterminate v-if="isPrinting" ></v-progress-circular>
                <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onProcessConfirm('EXPORT', onPrint)" v-bind:disabled.sync="isPrinting" v-show="!isPrinting"/>
            </GwFlexBox>

            <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                :height="gridHeight" :header="header" 
                :editable="true" :id="'idGrid'"  :rowsheight="80"
            ></BaseGridView>

        </GwGridLayout>
    </v-container>  
</template>


<script>
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';

    import moment from 'moment';
    export default {
        layout: 'default',
        middleware: 'user',
        components: { 
            'hr-basic-filter' :HRBasicFilter ,
            'employee-dialog' :EmployeeDialog ,
            HROrg,
        },

    
        data: () => ({
            header:[],
            lstOrg:[],
            lstNation:[],
            lstStatus:[],
            lstEmpType:[],
            lstReport:[{}],

            gridHeight: 0,
            isPrinting:false,
            selectedCompany:null,
            selectedOrg:null,
            selectedNation:null,
            selectedStatus:null,
            selectedEmpType:null,
            searchText:'',
            selectedReport:null,

            dso: {
                type: 'grid',
                selpro: 'sp_sel_test',
                updpro: 'sp_upd_test',
                elname: [
                    "_rowstatus", "PK", "FILE", "FILE_NAME", "FILE2", "FILE2_NAME"
                ],
            }
        }),
        watch: {
            
        },
    
        computed: {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() {
                return this.windowHeight / 3 * 2
            },
        },
    
        async created() {
            this.lstOrg = await this._getOrgByUser(this.user.PK);
            this.prepareCommonData();
        },
    
        methods: {
            prepareCommonData(){
                this.header = [
                    { title: this.$t("pk" )     , field:"PK"        , editable: false  , type: "", width:200},
                    { title: this.$t("file_name")       , field:"FILE_NAME"         , editable: false  , type: ""},
                    { title: this.$t("file_size")       , field:"FILE_SIZE"         , editable: false  , type: ""},
                    { title: this.$t("file")       , field:"FILE"         , editable: false  , type: "file", accept: "image/*" , width:200, alignment: 'right'},
                    

                    { title: this.$t("file2_name")       , field:"FILE2_NAME"         , editable: false  , type: ""},
                    { title: this.$t("file2_size")       , field:"FILE2_SIZE"         , editable: false  , type: ""},
                    { title: this.$t("file2")       , field:"FILE2"         , editable: false  , type: "file", width:200, alignment: 'right'},
                    
                    
                    { title: this.$t("remark")       , field:"REMARK"         , editable: true  , type: "", width:200},
                ];
            },

            async orgchanged(org_pk, org){
                if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];

                    let parentCodes = [
                        "HR0009","HR0022", "HR0017"
                    ] ;
                    let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);

                    this.lstNation = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ];
                    this.lstStatus = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[1], ];
                    this.lstEmpType =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[2], ];

                    this.selectedStatus = 'A';

                }
            },
    
            getParameter() {
                let pa = [
                    this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.searchText
                ];
                return pa;
            },
    
            async onSearch(){
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onSearch(this.dso);
            },
    
            async onSave() {
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onSave(this.dso);
            },

            async onAdd(){
                this.$refs.idGrid.onAdd();
            },
    
            async onDelete(){
            },

            async onPrint(){},
        },
    }
    </script>