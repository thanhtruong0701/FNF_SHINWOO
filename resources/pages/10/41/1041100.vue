<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <div>
            <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,80)">
                <HROrg colspan="3" :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
                <BaseSelect colspan="3" :outlined="true" :label="$t('nation')" v-model="selectedNation" :lstData="lstNation" item-text="NAME" item-value="CODE"   />
                <BaseSelect colspan="3" :outlined="true" :label="$t('status')" v-model="selectedStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE"   />
                <GwFlexBox colspan="3"  class="py-1" justify="end">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
                    <BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onOpenDialog"/>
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


                <BaseSelect colspan="3" :outlined="true" :label="$t('modify_kind')" v-model="selectedModKind" :lstData="lstModKind" item-text="NAME" item-value="CODE"   />
                <BaseSelect colspan="3" :outlined="true" :label="$t('content')" v-model="selectedContent" :lstData="lstContent" item-text="NAME" item-value="CODE"   />
                <v-row no-gutters colspan="3">
                    <v-col cols="12" lg="6" md="6">
                        <BaseDatePicker null v-model="selectedModFrom" outlined  :label="$t('modify_from')"  class="px-1 "></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6" md="6" >
                        <BaseDatePicker null v-model="selectedModTo" outlined  :label="$t('modify_to')"  class="px-1 "></BaseDatePicker>
                    </v-col>
                </v-row>
                
                <GwFlexBox colspan="3"  class="py-1" justify="end" >
                    <BaseSelect colspan="3" :outlined="true" :label="$t('graft_book')" v-model="selectedGraftBook" :lstData="lstGraftBook" item-text="NAME" item-value="CODE"   />
                    <BaseButton btn_type="default" icon_type="graft_book" :btn_text="$t('graft_book')" @onclick="onProcessConfirm('GRAFT_BOOK', onGraftBook)" v-bind:disabled.sync="isProcessing" v-show="!isProcessing"/>
                </GwFlexBox>

                <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
                    :height="gridHeight" :header="header" :id="'idGrid'"  
                    @row-updated="cellChanged"
                ></BaseGridView>
            </GwGridLayout>
        </div>
        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd" :multiSelectMode="true"></employee-dialog>
    </v-container>  
</template>


<script>
    import moment from "moment";
    import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
    import HROrg from '@/components/part/10/controls/hr_organization.vue';

    import EmployeeDialog from '@/components/part/10/41/1041100_employee_modify_ins.vue';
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
            lstYn:[],
            lstNation:[],
            lstStatus:[],
            lstEmpType:[],
            lstModKind:[],
            lstContent:[],
            lstGraftBook:[],
            lstReport:[{}],

            gridHeight: 0,
            isPrinting:false,
            selectedCompany:null,
            selectedOrg:null,
            selectedNation:null,
            selectedStatus:null,
            selectedEmpType:null,
            searchText:'',
            selectedModKind:null,
            selectedModKindGrid:null,
            selectedContent:null,
            selectedContentGrid:null,
            selectedReport:null,
            selectedModFrom:null,
            selectedModTo: null,
            selectedGraftBook:null,
            
            dso:{
                type: 'grid',
                selpro:'hr_sel_1041100_modify_ins',
                updpro:'hr_upd_1041100_modify_ins',
                elname:[
                    "_rowstatus", "PK", 'MODIFY_KIND', 'CONTENT', 'NEW', 'OLD', 'MODIFY_DT', 'REASON', 'THR_EMP_PK', 'SAVE_SEQ'
                ],
                requirecol: ["MODIFY_KIND", "CONTENT"]
            },

            dsoGraftBook:{
                type: 'process',
                updpro: 'hr_pro_1041100_graft_book',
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
            async prepareCommonData(){                
                this.lstYn = [
                    { CODE: 'ALL', NAME: this.$t('select_all')},
                    { CODE: 'Y', NAME: this.$t('yes')},
                    { CODE: 'N', NAME: this.$t('no')},
                ];

            },

            async orgchanged(org_pk, org){
                if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                    this.selectedCompany = org["TCO_COMPANY_PK"];

                    let parentCodes = [
                        "HR0009","HR0022", "HR0017", 'HR0177', 'HR0132'
                    ] ;
                    let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);

                    this.lstNation = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ];
                    this.lstStatus = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[1], ];
                    this.lstEmpType =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[2], ];
                    this.lstModKind =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[3], ];
                    this.lstModKindGrid =[...listCommonCode[3], ];
                    this.lstContent =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[4], ];
                    this.lstContentGrid =[...listCommonCode[4], ];
                    this.lstGraftBook = [...this.lstYn];

                    this.selectedStatus = 'A';

                    this.header = [
                        { title: ("org_nm" )     , field:"TCO_ORG_PK" , type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.lstOrg }, fixed: true, width:200 },
                        { title: ("emp_id" )         , field:"EMP_ID"         , editable: false  , type: "", fixed: true},
                        { title: ("full_name")       , field:"FULL_NAME"      , editable: false  , type: "", width:200, fixed: true},
                        { title: ("social_no" )      , field:"SOCIAL_NO"      , editable: false  , type: ""},
                        { title: ("health_no" )      , field:"HEALTH_NO"      , editable: false  , type: ""},
                        { title: ("modify_kind" )     , field:"MODIFY_KIND"   , editable: true , type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstModKindGrid }, width:200 },
                        { title: ("content" )       , field:"CONTENT"         , editable: true , type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstContentGrid }, width:200 },
                        { title: ("new_value" )      , field:"NEW"            , editable: true  , type: ""},
                        { title: ("old_value" )      , field:"OLD"            , editable: true  , type: ""},
                        { title: ("modify_dt" )      , field:"MODIFY_DT"      , editable: true  , type: "date"},
                        { title: ("reason" )      , field:"REASON"            , editable: true  , type: "", width:200 },
                    ];

                }
            },

            cellChanged(args, rowData) {
                let data = { ...rowData };
                let col = args.datafield;
                let row = args.rowindex;

                if(col == "CONTENT"){
                    if(data.MODIFY_KIND == "" || data.MODIFY_KIND == null || data.MODIFY_KIND == undefined ) {
                        this.showNotification("warning", this.$t("please_select_modify_kind_first"), '', 3000);
                        return;
                    }

                    if(String(data.MODIFY_KIND) == '1')  {
                        if(data.CONTENT != "01" && data.CONTENT != "02")  {
                            this.showNotification("warning", this.$t("content_not_match_with_modify_kind"), '', 3000);
                            return;
                        }
                    }

                    if(String(data.MODIFY_KIND) == '2')  {
                        if(data.CONTENT != "03" && data.CONTENT != "04" && data.CONTENT != "05"&& data.CONTENT != "06")  {
                            this.showNotification("warning", this.$t("content_not_match_with_modify_kind"), '', 3000);
                            return;
                        }
                    }

                    if(String(data.MODIFY_KIND) == '3')  {
                        if(data.CONTENT != "" )  {
                            this.showNotification("warning", this.$t("modify_kind_dont_need_content"), '', 3000);
                            return;
                        }
                    }
                }

                if(col == "MODIFY_KIND") {
                    if(String(data.MODIFY_KIND) == '4') {
                        this.$refs.idGrid.onSet("OLD", data.SOCIAL_NO, true);
                        this.$refs.idGrid.onSet("NEW", data.SOCIAL_NO_OLD, true);
                        this.$refs.idGrid.onSet("CONTENT", "07", true);
                    }
                }
            },

            checkValid(){
                let b = true;
                let datas =  this.$refs.idGrid.getData();
                for(let i = 0; i< datas.length; i++) {
                    let data= datas[i];

                    if(data.MODIFY_KIND == "" || data.MODIFY_KIND == null || data.MODIFY_KIND == undefined ) {
                        this.showNotification("warning", `${this.$t('row')} ${i+1}: ${this.$t("please_select_modify_kind_first")} ` , '', 3000);
                        b=false;
                        break;
                    }

                    if(String(data.MODIFY_KIND) == '1')  {
                        if(data.CONTENT != "01" && data.CONTENT != "02")  {
                            this.showNotification("warning", `${this.$t('row')} ${i+1}: ${this.$t("content_not_match_with_modify_kind")} `, '', 3000);
                            b=false;
                            break;
                        }
                    }

                    if(String(data.MODIFY_KIND) == '2')  {
                        if(data.CONTENT != "03" && data.CONTENT != "04"&& data.CONTENT != "05"&& data.CONTENT != "06")  {
                            this.showNotification("warning", `${this.$t('row')} ${i+1}: ${this.$t("content_not_match_with_modify_kind")} `, '', 3000);
                            b=false;
                            break;
                        }
                    }

                    if(String(data.MODIFY_KIND) == '3')  {
                        if(data.CONTENT != "" )  {
                            this.showNotification("warning", `${this.$t('row')} ${i+1}: ${this.$t("modify_kind_dont_need_content")} `, '', 3000);
                            b=false;
                            break;
                        }
                    }
                }
                return b;
            },
    
            getParameter() {
                let pa = [
                    this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.searchText
                    , this.selectedModKind, this.selectedContent, this.selectedModFrom, this.selectedModTo, this.selectedGraftBook
                ];
                return pa;
            },
    
            async onSearch(){
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onSearch( this.dso);
            },

            onOpenDialog(){
                this.$refs.employeeDialog.dialogIsShow = true;
            },
            async onAdd(data){
                const selectedData = data;
                if(!!!data) return;
                let newRow = {
                    PK: 0,
                    THR_EMP_PK: selectedData.PK,
                    TCO_ORG_PK: selectedData.TCO_ORG_PK,
                    EMP_ID: selectedData.EMP_ID,
                    FULL_NAME: selectedData.FULL_NAME,
                    SOCIAL_NO_OLD: selectedData.SOCIAL_NO_OLD,
                    SOCIAL_NO: selectedData.SOCIAL_NO,
                    HEALTH_NO: selectedData.HEALTH_NO,
                    MODIFY_DT: moment().format('YYYYMMDD'),
                    _rowstatus: 'i'
                };

                this.$refs.idGrid.onAdd(newRow);
            },
    
            
            async onSave() {
                this.dso.para = this.getParameter();

                if(this.checkValid()) {
                    this.$refs.idGrid.onSave( this.dso);
                }
            },
            
            async onDelete(){
                this.dso.para = this.getParameter();
                this.$refs.idGrid.onSave( this.dso);
            },

            async onGraftBook(){
                let selectedData = this.$refs.idGrid.onSelectedData();
                if(selectedData) {
                    selectedData = !Array.isArray(selectedData) ?  [selectedData] : selectedData;

                    let promises = selectedData.map(async(q)=> {
                        if(q["PK"] != null && q["PK"] !="" && q["PK"] != undefined){
                            this.dsoGraftBook.para = [q["PK"]];
                            let result = await this._dsoCall(this.dsoGraftBook, 'process', false);
                        }
                    });

                    await Promise.all(promises);

                    this.showNotification("success", this.$t("graft_book_complete"), '', 1000);
                }
            },

            async onPrint(){
                
            },

            
        },
    }
    </script>