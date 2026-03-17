<template>
<div>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
      <v-row class="px-1">

          <v-col cols="12" lg="3">
              <v-card v-resize="onResize" :height="limitHeight">
                    <v-slide-y-transition hide-on-leave>
                        <v-skeleton-loader type="list-item@10" v-if="!companyList.length"></v-skeleton-loader>
                        <v-treeview activatable dense hoverable return-object transition class="pointer" item-key="PK" item-text="NAME" item-children="childCompany"
                                    open-all :active.sync="active" :color="currentTheme" :items="companyList" @update:active="getSelectedCompany" v-else>
                            <template v-slot:prepend="{ item, open }">
                            <v-icon v-if="item.LEAF === 0">
                                {{ open ? 'mdi-office-building' : 'mdi-office-building' }}
                            </v-icon>
                            <v-icon v-else>mdi-account-circle</v-icon>
                            </template>
                        </v-treeview>
                    </v-slide-y-transition>
                </v-card>
          </v-col>
        
          <v-col cols="12" lg="9">
              <v-form lazy-validation ref="entryForm" v-model="formIsValid">
              <v-row no-gutters>
                <v-col md="2" class="d-flex justify-start">
                    <BaseButton btn_type="text" icon_type="calendar" :btn_text="$t('picture_guest_log')" @onclick="onShowTerminalGuest"  />
                </v-col>
                <v-col md="2" class="d-flex justify-end">
                    <BaseButton btn_type="icon" icon_type="attachment" :btn_text="$t('attach_photo')" @onclick="attachPhoto()" />
                    <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear_photo')" @onclick="clearPhoto()" />
                </v-col>
                <v-col md="8" class="d-flex justify-end">
                    <BaseButton btn_type="icon" icon_type="reset" :btn_text="$t('reset')" v-bind:disabled.sync="isProcessing"  @onclick="onProcessConfirm('RESET')"/>
                    <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" v-bind:disabled.sync="isProcessing"  @onclick="onProcessConfirm('SAVE')"/>
                    <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" v-bind:disabled.sync="isProcessing"  @onclick="onProcessConfirm('DELETE')"/>
                </v-col>
              </v-row>
              <v-row no-gutters>
                  <v-col cols="12" lg="4" align="center">
                      <DataGridView 
                        select_mode="Single" 
                        ref="grdEmpPhoto" 
                        :max_height="363" 
                        sel_procedure="VS_SEL_1110020_PHOTO_NOCACHE"
                        upd_procedure="VS_UPD_1110020_PHOTO_NOCACHE"
                        :filter_paras="[
                            this.data.PK,
                        ]"
                        :update_paras="[
                            'SEQ',
                            'PHOTO_PK',
                            'TVS_VISITOR_PK'
                        ]"
                        :imageBlobSize="100"
                        @onRowDblClick="handleRowDblClick"
                        :header="[
                            { 
                            dataField: 'SEQ', 
                            caption: $t('seq'), 
                            allowEditing: false 
                            },
                            {
                            dataField: 'TYPE',
                            caption: this.$t('type'),
                            allowEditing: false,
                            },
                            {
                            dataField: 'PHOTO',
                            caption: this.$t('photo'),
                            allowEditing: false,
                            dataType: 'imageBlob',
                            cssClass: 'text-center'
                            },
                        ]"
                    />
                  </v-col>
                  <v-col cols="12" lg="8">

                      <v-row no-gutters>
                          <v-col class="px-1 py-1"  lg="6">
                              <v-row no-gutters>
                                <BaseButton btn_type="icon" icon_type="menu" :btn_text="$t('org_list')"  @onclick="openOrgList" />
                                <BaseSelect :label="$t('ORGANIZATION')" :outlined="true" v-model="data.TCO_ORG_PK" :lstData="orgList"  item-text="TEXT" item-value="PK" />    
                              </v-row>
                              
                          </v-col>
                      </v-row>

                      <v-row no-gutters>
                          <v-col class="px-1 py-1" lg="6">
                              <v-select dense cache-items hide-details outlined 
                                item-value="PK"  item-text="NAME" :label="$t('company')" 
                                :items="companySelectList" v-model="data.TVS_COMPANY_PK"
                                :rules="validationRule.nameRules"
                                ></v-select>
                          </v-col>
                           <v-col class="px-1 py-1" lg="3">
                              <v-text-field clearable dense hide-details outlined  :label="$t('position')" v-model="data.POSITION" ></v-text-field>
                          </v-col>
                          <v-col class="px-1 py-1" lg="3">
                              <!--<v-text-field clearable dense hide-details outlined  :label="$t('terminal_id')" v-model="data.USER_ID" ></v-text-field>-->
                              <BaseSelect :outlined="true" multiple
                                          item-value="CODE"
                                          item-text="NAME"
                                          :label="$t('TERMINAL')"
                                          :lstData="setColumnListTerminal"
                                          v-model="setColumnValueTerminal">
                              </BaseSelect>
                          </v-col>
                      </v-row>


                      <v-row no-gutters>
                          <v-col class="px-1 py-1" lg="6">
                              <v-text-field clearable dense hide-details outlined  :label="$t('visitor_name')" v-model="data.VISITOR_NAME" :rules="validationRule.nameRules"></v-text-field>
                          </v-col>
                          <v-col class="px-1 py-1" lg="3">
                              <v-text-field clearable dense hide-details outlined  :label="$t('visitor_id')" v-model="data.VISITOR_ID" readonly></v-text-field>
                          </v-col>
                          <v-col class="px-1 py-1" lg="3">
                              <!--<v-text-field clearable dense hide-details outlined  :label="$t('terminal_id')" v-model="data.USER_ID" ></v-text-field>-->
                              <BaseSelect :outlined="true"
                                    item-value="PK"
                                    item-text="TEXT"
                                    :label="$t('access_time')"
                                    :lstData="AccessTimeList"
                                    v-model="data.ACCESS_TIME_GROUP_CODE">
                                </BaseSelect>
                          </v-col>
                      </v-row>
                      <v-row no-gutters>
                          <v-col class="px-1 py-1">
                              <v-text-field clearable dense hide-details outlined  :label="$t('visitor_fname')" v-model="data.VISITOR_FNAME" ></v-text-field>
                          </v-col>
                          <v-col class="px-1 py-1">
                              <v-text-field clearable dense hide-details outlined  :label="$t('visitor_lname')" v-model="data.VISITOR_LNAME" ></v-text-field>
                          </v-col>
                      </v-row>
                      <v-row no-gutters>
                          <v-col class="px-1 py-1">
                              <date-picker :outlined="true"   :label="$t('birth_dt')" :selectMode="false" @returnValue="data.BIRTH_DT = $event" :inputValue='data.BIRTH_DT' :defaultType="null" ></date-picker>
                          </v-col>
                          <v-col class="px-1 py-1">
                              <v-select dense cache-items hide-details outlined   item-value="CODE" item-text="NAME" :label="$t('gender')"   :items="genderList" v-model="data.SEX"> </v-select>
                          </v-col>
                      </v-row>

                      <v-row no-gutters>
                          <v-col class="py-1" lg="6">
                              <v-row no-gutters >
                                  <v-col lg="6" class="px-1"> <BaseSelect :label="$t('vaccine_status')" :outlined="true" v-model="data.VACCINE_STATUS" :lstData="vaccineStatusList"  item-text="NAME" item-value="CODE" /> </v-col>
                                  <v-col lg="6" class="px-1"> <BaseSelect :label="$t('vaccine_type')" :outlined="true" v-model="data.VACCINE_TYPE" :lstData="vaccineTypeList"  item-text="NAME" item-value="CODE" /> </v-col>
                              </v-row>

                                  
                          </v-col>
                          <v-col class="px-1 py-1"  lg="6">
                              <BaseInput :outlined="true" :label="$t('PERSON_ID')" v-model="data.PERSONAL_ID"  />
                          </v-col>
                      </v-row>

                      <v-row no-gutters>
                          <v-col class="px-1 py-1">
                              <BaseSelect :label="$t('status')" :outlined="true" v-model="data.STATUS" :lstData="statusList"  item-text="NAME" item-value="CODE" /> 
                          </v-col>
                          <v-col class="px-1 py-1">
                              <BaseDatePicker v-model="data.IN_ACTIVE_DT" outlined  :label="$t('IN_ACTIVE_DT')"  class="px-0" :clearable="true" null ></BaseDatePicker>
                          </v-col>
                      </v-row>


                  </v-col>
              </v-row>

              <v-row class="pt-1" dense>
                <v-col cols="12">
                    <BaseTabs>
                        <BaseTab :name="$t('general_info')">

                            <v-row no-gutters>
                                <v-col class="py-1" cols="12" lg="4">
                                    
                                    <v-row no-gutters>
                                        <v-col class="px-1">
                                            <date-picker :outlined="true"   :label="$t('begin_dt')" :selectMode="false" @returnValue="data.BEGIN_DT = $event" :inputValue='data.BEGIN_DT' :defaultType="null" ></date-picker>
                                        </v-col>
                                        <v-col class="px-1">
                                            <date-picker :outlined="true"   :label="$t('end_dt')" :selectMode="false" @returnValue="data.END_DT = $event" :inputValue='data.END_DT' :defaultType="null" ></date-picker>
                                        </v-col>
                                    </v-row>
                                    
                                </v-col>
                                <v-col class="px-1 py-1" cols="12" lg="4">
                                    <v-text-field clearable dense hide-details outlined  :label="$t('tel')" v-model="data.TEL" ></v-text-field>
                                </v-col>
                                <v-col class="px-1 py-1" cols="12" lg="4">
                                    <v-text-field clearable dense hide-details outlined  :label="$t('email')" v-model="data.EMAIL" ></v-text-field>
                                </v-col>
                            </v-row>

                            <v-row no-gutters>
                                <v-col class="px-1 py-1" cols="12" lg="4">
                                    <v-select dense cache-items hide-details outlined 
                                            item-value="CODE"  item-text="NAME" :label="$t('nation')" 
                                            :items="nationList" v-model="data.NATION"
                                            >
                                    </v-select>
                                </v-col>
                                <v-col class="px-1 py-1" cols="12" lg="8">
                                    <v-text-field clearable dense hide-details outlined  :label="$t('address')" v-model="data.CURRENT_ADDR" ></v-text-field>
                                </v-col>
                            </v-row>

                            <v-row no-gutters>
                                <v-col class="px-1 py-1" cols="12" lg="12">
                                    <v-textarea clearable dense hide-details outlined  :label="$t('remark')" v-model="data.REMARK" ></v-textarea>
                                </v-col>
                            </v-row>
                        
                        </BaseTab>

                        <BaseTab :name="$t('pcr_status')">
                            <v-row no-gutters>
                                <v-col class="d-flex justify-end">
                                    <BaseButton btn_type="icon" icon_type="detail" :btn_text="$t('view_pcr')" v-bind:disabled.sync="isProcessing"  @onclick="onViewPCR"/>

                                    <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" v-bind:disabled.sync="isProcessing"  @onclick="onAddPCR"/>
                                    <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" v-bind:disabled.sync="isProcessing"  @onclick="onDeletePCR(true)"/>
                                    <BaseButton btn_type="icon" icon_type="undelete" :btn_text="$t('undelete')" v-bind:disabled.sync="isProcessing"  @onclick="onDeletePCR(false)"/>
                                </v-col>
                            </v-row>
                            <v-row no-gutters>
                                <hr-grid ref='idGridPCR'
                                :editable="true" 
                                :height="limitHeightPCR"
                                :header="headerPCR"  
                                @onCellDblClick="cellClickPCR"/>
                            </v-row>
                        </BaseTab>

                    </BaseTabs>
                </v-col>
              </v-row>

            </v-form>

          </v-col>
        
      </v-row>
      <v-file-input
        ref="refFile"
        prepend-icon="mdi-paperclip"
        :label="$t('attach_file')"
        @change="changeFile"
        v-model="photoVal.file"
        v-show="false"
        ></v-file-input>

        <v-file-input
        ref="refFilePCR"
        prepend-icon="mdi-paperclip"
        :label="$t('attach_file')"
        @change="changeFilePCR"
        v-model="photoPCRVal.file"
        v-show="false"
        ></v-file-input>

      <TerminalGuestLog ref="guestLog" @callBack="onSelectedTerPic" ></TerminalGuestLog>
      <OrganizationDialog ref="orgDialog" :height="popUpHeight" @callback="callbackOrg"></OrganizationDialog>

        <v-dialog v-model="img_dialog" persistent max-width="800">
            <v-card>
                <img :src="img_dialog_url" width="800" />
                <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="green darken-1" text @click="img_dialog = false"
                    >OK</v-btn
                >
                </v-card-actions>
            </v-card>
        </v-dialog>
      
  </v-container>  
  </div>
</template> 






<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRPhoto from '@/components/part/10/controls/hr_photo.vue';
import TerminalGuestLog from '@/components/part/11/TerminalGuestLog.vue';
import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
 import listToTree from "list-to-tree-lite";


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-photo' :HRPhoto ,
      TerminalGuestLog,
      OrganizationDialog
    },

        data: () => ({
            setColumnListTerminal: [],
            setColumnValueTerminal: [],
            AccessTimeList: [],

            companyList:[],
            companySelectList:[],
            data: null,
            actionProcess: null,
            formIsValid: false,

            img_dialog: false,
            img_dialog_url: "",

            nationList:[],
            genderList:[],
            active: [],
            orgList:[],
            statusList:[],
            vaccineStatusList:[],
            vaccineTypeList:[],
            pcrStatusList:[],
            headerPCR:[],
            photoVal: {
                file: null,
                proc: "SYS_UPD_FILE",
                folder: "File",
                tes_file_pk: 0,
                table_name: "TVS_PHOTO",
                master_table: "TVS_VISITOR",
                master_table_pk: 0,
            },

        photoPCRVal: {
            file: null,
            proc: "SYS_UPD_FILE",
            folder: "File",
            tes_file_pk: 0,
            table_name: "TVS_FILE_ATTACHMENT",
        },
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight/2 },
      limitHeightPCR() { return 200 },
      popUpHeight() {
          return Math.floor((this.formContainerHeight*50)/100)
      }
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.initOject();
      this.createHeader();
    },

    mounted() {
            this.getAccessTimeList();
        },
   
    methods: {
        async prepareCommonData(){
        
            let parentCodes = [
                "HR0009", "HR0007", "HR0255", "HR0256", "HR0257", "HR0215"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );

            this.nationList = listCommonCode[0];
            this.genderList = listCommonCode[1];
            this.orgList = await this._getOrgByUser(this.user.PK);

            this.orgList.map( q => {
                q["PK"] = Number(q["PK"]);
            })

            this.statusList = [
                { CODE: 'A' , NAME: this.$t("ACTIVE") },
                { CODE: 'R' , NAME: this.$t("IN_ACTIVE") },
            ];

            this.vaccineStatusList = listCommonCode[2];
            this.vaccineStatusList.unshift( { CODE: ' ' , NAME: " " } );


            this.vaccineTypeList = listCommonCode[3];
            this.vaccineTypeList.unshift( { CODE: ' ' , NAME: " " } )

            this.pcrStatusList = listCommonCode[4];
            this.pcrStatusList.unshift( { CODE: ' ' , NAME: " " } )
            this.setColumnListTerminal = listCommonCode[5];
            this.setColumnValueTerminal[0] = this.setColumnListTerminal[0].CODE;
        },

        async createHeader(){

            await this.prepareCommonData();

            //get company list
            await this.getListCompany();

            this.headerPCR = [
                { title: this.$t("pcr_status"      )    , field:"PCR_STATUS"        , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.pcrStatusList}, width: 70 },
                { title: this.$t("PCR_DATE"      )      , field:"PCR_DT"            , editable: true  , type: "date"},
                { title: this.$t("PCR_EXPIRE_DATE" )    , field:"PCR_EXPIRE_DT"     , editable: false  , type: "date"},
                { title: this.$t("ATTACH_FILE" )        , field:"ATTACH_FILE"       , editable: false  , type: "", width: 200},
                { title: this.$t("FILE_SIZE"      )     , field:"FILE_SIZE"         , editable: false , type: "", width: 70},
                { title: this.$t("UPLOAD_DATE"      )   , field:"UPLOAD_DATE"       , editable: false , type: "", width: 120},
                { title: this.$t("TIMES"      )          , field:"TIMES"              , editable: false , type: "", width: 70},
                { title: this.$t("REMARK"      )        , field:"REMARK"            , editable: true  , type: ""},
            ];
        },

        async getListCompany() {
            const dso = {
                type: 'grid',
                selpro: 'VS_sel_1110020_list_comp',
                para: null,
            }

            const result = await this._dsoCall(dso, 'select', false)
            if(result) {
                const filteredMenu = listToTree(result, { idKey: 'PK', parentKey: 'P_PK', childrenKey: 'childCompany' })
                this.companyList = filteredMenu;
            } 

            const dso2 = {
                type: 'grid',
                selpro: 'VS_sel_1110020_sel_comp',
                para: null,
            }

            const result2 = await this._dsoCall(dso2, 'select', false)

            if(result2) {
                this.companySelectList = result2;
            } 
        },

        initOject(){
            this.params = [ 
                "_rowstatus", "PK", "VISITOR_ID", "VISITOR_NAME", "VISITOR_FNAME", "VISITOR_LNAME",
                "TVS_COMPANY_PK", "BIRTH_DT", "SEX", "POSITION",
                "BEGIN_DT", "END_DT", "TEL", "EMAIL", "NATION",
                "CURRENT_ADDR", "PHOTO_PK", "REMARK", "USER_ID"
                , 'TCO_ORG_PK', 'STATUS', 'IN_ACTIVE_DT', 'PERSONAL_ID', 'VACCINE_STATUS', 'VACCINE_TYPE'
                , "ACCESS_TIME_GROUP_CODE"
            ] ;

            this.data = this._initObject(this.params);
        },

        async getSelectedCompany(){
            if (this.active.length) {
                this.data.PK =  -this.active[0].PK ; //- XAC DINH LA NV
                
                let obj = this.active[0];
                if(obj["LVL"] === 1) {
                    // //company thi ko can add
                    // console.log(this.data);
                    // if(this.data.PK == null || this.data.PK <= 0){
                    //     this.data.TVS_COMPANY_PK = this.active[0].PK
                    // }
                    return;
                }

                
                const dso = {
                    type: 'control',
                    selpro: 'vs_sel_1110020_visitor_v2',
                    para: [this.data.PK],
                }

                const result = await this._dsoCall(dso, 'select', false)
                if(result) {
                    this.data = result;
                    this.photoVal.master_table_pk = this.data.PK;
                    this.$refs.grdEmpPhoto.loadData();

                    const dso = {
                        type: 'grid',
                        selpro: 'vs_sel_1110020_visitor_pcr',
                        para: [this.data.PK],
                    }
                    this.$refs.idGridPCR.onSearch(dso);

                }
                
            } 
        },

        openOrgList(){
            this.$refs.orgDialog.dialogIsShow = true;
        },

        callbackOrg(data) {
            if(data) {
                this.data.TCO_ORG_PK = data.PK;
            }
        },



        async attachPhoto(){
          if(!this.$refs.grdEmpPhoto.selectedDatas.length){
            this.showNotification('warning', this.$t('attach_photo'), this.$t('please_select_photo_type_to_attach_photo'));
          }
          else{
            this.$refs.refFile.$refs.input.click();
          }
        },

        async clearPhoto(){
          if(!this.$refs.grdEmpPhoto.selectedDatas.length){
            this.showNotification('warning', this.$t('attach_photo'), this.$t('please_select_photo_type_to_clear_photo'));
          }
          else{
            this.$refs.grdEmpPhoto.selectedDatas[0]._rowstatus = "u";
            this.$refs.grdEmpPhoto.selectedDatas[0].PHOTO_PK = null;
            this.savePhoto();
          }
        },

        async savePhoto(){
          this.$refs.grdEmpPhoto.saveData();
        },

        async handleRowDblClick({ data, rowType }) {
            this.attachPhoto();
        },

        async changeFile(file) {
            if (file == "" || file == "undefined") {
                return;
            }
            this.file = file;
            const formData = new FormData();
            formData.append("file", this.photoVal.file);
            formData.append("proc", this.photoVal.proc);
            formData.append("folder", this.photoVal.folder);
            formData.append("para", JSON.stringify([
                this.photoVal.tes_file_pk,
                this.photoVal.table_name,
                this.photoVal.master_table,
                this.photoVal.master_table_pk,
            ]));

            const res = await this.$axios({
                method: "post",
                url: "/dso/uploadfile",
                data: formData,
            });

            if (res.data.data) {
                this.$refs.grdEmpPhoto.selectedDatas[0]._rowstatus = "u";
                this.$refs.grdEmpPhoto.selectedDatas[0].PHOTO_PK = res.data.data.p_rtn_cur[0].PK;
                this.photoVal.file = null;
                this.savePhoto();
            }
        },

        async changeFilePCR(file) {
            if (file == "" || file == "undefined") {
                return;
            }
            this.file = file;
            const formData = new FormData();
            formData.append("file", this.photoPCRVal.file);
            formData.append("proc", this.photoPCRVal.proc);
            formData.append("folder", this.photoPCRVal.folder);
            formData.append("para", JSON.stringify([
                this.photoPCRVal.tes_file_pk,
                this.photoPCRVal.table_name,
                this.photoPCRVal.master_table,
                this.photoPCRVal.master_table_pk,
            ]));

            const res = await this.$axios({
                method: "post",
                url: "/dso/uploadfile",
                data: formData,
            });

            if (res.data.data) {
                let photo_pk = res.data.data.p_rtn_cur[0].PK;
                const dso = {
                    type: 'process',
                    updpro: 'sys_sel_file',
                    para: ["TVS_FILE_ATTACHMENT", photo_pk]
                };

                const result = await this._dsoCall(dso, 'process', false)
                if(result && result.length>0) {
                    let data = result[0];
                    
                    this.$refs.idGridPCR.onSet("ATTACH_FILE", data["FILENAME"] );
                    this.$refs.idGridPCR.onSet("FILE_SIZE", data["FILESIZE"] ? (data["FILESIZE"] /1024/1024).toFixed(2) + " MB" : null  );
                    this.$refs.idGridPCR.onSet("UPLOAD_DATE", data["MOD_DT_STR"] ? data["MOD_DT_STR"] : data["CRT_DT_STR"]);
                    this.$refs.idGridPCR.onSet("TVS_FILE_ATTACHMENT_PK", data["PK"] );
                }
            }
        },
      
        
        onAddPCR(){
            this.$refs.idGridPCR.onAddLast();
        },

        onDeletePCR(isDelete){
            this.$refs.idGridPCR.onSetMarkedDelete(isDelete);
        },

        onSavePCR(){
            this.$refs.idGridPCR.onSetAll("TVS_VISITOR_PK", this.data.PK, false);

            const dso = {
            type: 'grid',
            selpro: 'vs_sel_1110020_visitor_pcr',
            updpro: 'vs_upd_1110020_visitor_pcr',
            para: [this.data.PK],
            elname:[
                "_rowstatus", "PK", "TVS_VISITOR_PK", "PCR_STATUS", "PCR_DT", "PCR_EXPIRE_DT", "REMARK", "TVS_FILE_ATTACHMENT_PK"
            ],
            requirecol:[ "PCR_STATUS"]
            };

            this.$refs.idGridPCR.onSave(dso, false);
        },

        cellClickPCR(column, datas ){
            try {
                if(column["dataField"] == "ATTACH_FILE") {
                    this.$refs.refFilePCR.$refs.input.click();
                }
            }catch{}
        },

        async onViewPCR(){
            let selectedPCR = this.$refs.idGridPCR.onSelectedData();
            if(!!!selectedPCR) {
                this.showNotification("warning", this.$t("warning"), this.$t('please_select_pcr'));
                return;
            }

            if(!!!selectedPCR["TVS_FILE_ATTACHMENT_PK"]) {
                this.showNotification("warning", this.$t("warning"), this.$t('no_file_uploaded'));
                return;
            }

            const dso = {
                type: 'process',
                updpro: 'sys_sel_file',
                para: ["TVS_FILE_ATTACHMENT", selectedPCR["TVS_FILE_ATTACHMENT_PK"]]
            };

            const result = await this._dsoCall(dso, 'process', false)
            if(result && result.length>0) {
                let data = result[0];
                if(data.CONTENTTYPE == "image") {
                    let url = this._getImageUrlFromBuffer(data.DATA);
                    this.img_dialog_url = url;//"https://i.imgur.com/ZKXdJQL.jpeg";
                    this.img_dialog = true;
                } else {
                    try{
                        let _blob = new Blob([data.DATA], {
                            type: "application/octet-stream",
                        });
                        let _url = window.URL.createObjectURL(_blob);
                        var tag_a = document.createElement("a");
                        document.body.appendChild(tag_a);
                        tag_a.style = "display: none";
                        tag_a.href = _url;
                        tag_a.download = data.FILENAME ;
                        tag_a.click();
                        window.URL.revokeObjectURL(_url);
                        tag_a.remove();
                    } catch{

                    }
                }
                
            }

            


        },

        async onProcessConfirm(action){

            this.actionProcess = action;
            //this.actionDialog = true;

            let promise = Swal.fire({
                icon: 'question',
                title: this.$t(`do_you_want_to_${action.toLowerCase()}`) ,
                showCancelButton: true,
                confirmButtonText: this.$t("yes"),
                cancelButtonText: this.$t("no")
            }).then((result) => {
                if (result.isConfirmed) {
                    this.onProcess();
                } 
            });

            await promise;
        },


        onProcess(){
            if(this.actionProcess === 'RESET')
            {
                this.onReset();
            }

            if(this.actionProcess === 'SAVE')
            {
                this.onSave();
            }

            if(this.actionProcess === 'DELETE')
            {

                this.data._rowstatus ='d';
                this.onSave();
            }
        },

        onReset() {
            this.initOject();
            this.data._rowstatus = 'i';
            this.active = [];
        },

        async onSave(){
            if(this.$refs.entryForm.validate() && this.$refs.idGridPCR.onCheckValid(["PCR_STATUS"]) ) {
                this.formIsValid = true;

                if(this.data._rowstatus !=='i' && this.data._rowstatus !=='d'){
                    this.data._rowstatus = 'u';
                }

                const dso = {
                    type: 'control',
                    selpro: 'vs_sel_1110020_visitor_v2',
                    updpro: 'vs_upd_1110020_visitor_v2',
                    para: [this.data.PK],
                    elname: this.params,
                    data: this.data,
                }
 
                //let savedPhoto = await this.$refs.photo.Save();

                const result = await this._dsoCall(dso, 'update', true)
                if(result) {
                    this.data = result;
                    this.getListCompany();

                    this.onSavePCR();
                } else {
                    this.showNotification("danger", this.$t("error_occurs"), '');
                }

            } else {
                this.formIsValid = false;
                this.showNotification("danger", this.$t("please_input_data"), '');
            }
        },

        onShowTerminalGuest(){
          if(!this.$refs.grdEmpPhoto.selectedDatas.length){
            this.showNotification('warning', this.$t('attach_photo'), this.$t('please_select_photo_type_to_show_terminal_guest'));
          }
          else{
            this.$refs.guestLog.dialogIsShow = true;
          }
        },

        async onSelectedTerPic(data){
            if(data)  {
                let pk = data.PK;
                const dso = {
                    type: 'process',
                    updpro: "vs_pro_1110020_upd_ter_pic",
                    para: [pk]
                }

                const result = await this._dsoCall(dso, 'process', false)
                if(result) {
                    this.$refs.grdEmpPhoto.selectedDatas[0]._rowstatus = "u";
                    this.$refs.grdEmpPhoto.selectedDatas[0].PHOTO_PK = result[0].PK;
                    this.savePhoto();
                } 
            }
        },

        async getAccessTimeList() {
            const dso = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_ACCESS_NOCACHE',
                para: [this.selectedCompany]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.AccessTimeList = result;
            } else {
                this.AccessTimeList = [];
            }
        },
        
    } 


  }
</script>
