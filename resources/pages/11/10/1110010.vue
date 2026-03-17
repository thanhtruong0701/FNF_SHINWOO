<template>
  <v-container fluid class="px-0 pt-0">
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
                            <v-icon v-else>mdi-office-building</v-icon>
                            </template>
                        </v-treeview>
                    </v-slide-y-transition>
                </v-card>
          </v-col>
        
          <v-col cols="12" lg="9">
              <v-form lazy-validation ref="entryForm" v-model="formIsValid">
              <v-row no-gutters>
                  <v-col cols="12" lg="12" align="right" class="px-1 py-1">
                   <v-btn small raised  color='primary' class="ml-1 px-0" v-bind:disabled.sync="isProcessing"  >
                        <v-icon medium  @click="onProcessConfirm('RESET')">mdi-eraser</v-icon>
                    </v-btn>
                    <v-btn small raised  color="light-blue" class="white--text"  @click="onProcessConfirm('SAVE')">
                        <v-icon>mdi-content-save</v-icon>
                    </v-btn>
                    <v-btn small raised  color="red" class="white--text"  @click="onProcessConfirm('DELETE')">
                        <v-icon>mdi-delete</v-icon>
                    </v-btn>
                  </v-col>
              </v-row>
              <v-row no-gutters>
                  <v-col cols="12" lg="4" align="center">
                      <BasePhoto v-model="data.PHOTO_PK" :table_name="'TVS_PHOTO'" ref="photo"></BasePhoto>
                  </v-col>
                  <v-col cols="12" lg="8">
                      <v-row no-gutters>
                          <v-col class="px-1 py-1">
                              <v-text-field clearable dense hide-details outlined  :label="$t('company_name')" v-model="data.NAME" :rules="validationRule.nameRules"></v-text-field>
                          </v-col>
                          <v-col class="px-1 py-1">
                              <v-text-field clearable dense hide-details outlined  :label="$t('company_id')" v-model="data.COMPANY_ID" :rules="validationRule.nameRules"></v-text-field>
                          </v-col>
                      </v-row>
                      <v-row no-gutters>
                          <v-col class="px-1 py-1">
                              <v-text-field clearable dense hide-details outlined  :label="$t('company_fname')" v-model="data.FNAME" ></v-text-field>
                          </v-col>
                          <v-col class="px-1 py-1">
                              <v-text-field clearable dense hide-details outlined  :label="$t('company_lname')" v-model="data.LNAME" ></v-text-field>
                          </v-col>
                      </v-row>
                      <v-row no-gutters>
                          <v-col class="px-1 py-1">
                              <v-text-field clearable dense hide-details outlined  :label="$t('business_sector')" v-model="data.BUSINESS_SECTOR" ></v-text-field>
                          </v-col>
                          <v-col class="px-1 py-1">
                              <v-text-field clearable dense hide-details outlined  :label="$t('company_size')" v-model="data.COMPANY_SIZE" ></v-text-field>
                          </v-col>
                      </v-row>
                      <v-row no-gutters>
                          <v-col class="px-1 py-1">
                              <v-text-field clearable dense hide-details outlined :label="$t('representative')" v-model="data.REPRESENTATIVE" :rules="validationRule.nameRules"></v-text-field>
                          </v-col>
                          <v-col class="px-1 py-1">
                              <v-select dense cache-items hide-details outlined
                                        item-value="PK" item-text="TEXT" :label="$t('company_master')"
                                        :items="companymasterList" v-model="data.TCO_COMPANY_PK">
                              </v-select>
                          </v-col>
                      </v-row>
                  </v-col>
              </v-row>

              <BaseTabs>
                <BaseTab :name="$t('general_info')">

                    <v-row no-gutters>
                        <v-col class="px-1 py-1" cols="12" lg="4">
                            <v-text-field clearable dense hide-details outlined  :label="$t('short_name')" v-model="data.SHORT_NAME" ></v-text-field>
                        </v-col>
                        <v-col class="px-1 py-1" cols="12" lg="4">
                            <v-text-field clearable dense hide-details outlined  :label="$t('tel')" v-model="data.TEL" ></v-text-field>
                        </v-col>
                        <v-col class="px-1 py-1" cols="12" lg="4">
                            <v-text-field clearable dense hide-details outlined  :label="$t('fax')" v-model="data.FAX" ></v-text-field>
                        </v-col>
                    </v-row>

                    <v-row no-gutters>
                        <v-col class="px-1 py-1" cols="12" lg="4">
                            <v-text-field clearable dense hide-details outlined  :label="$t('website')" v-model="data.WEBSITE" ></v-text-field>
                        </v-col>
                        <v-col class="px-1 py-1" cols="12" lg="8">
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
                            <v-text-field clearable dense hide-details outlined  :label="$t('address')" v-model="data.ADDRESS" ></v-text-field>
                        </v-col>
                    </v-row>

                    <v-row no-gutters>
                        <v-col class="px-1 py-1" cols="12" lg="12">
                            <v-textarea clearable dense hide-details outlined  :label="$t('remark')" v-model="data.REMARK" ></v-textarea>
                        </v-col>
                    </v-row>
                
                </BaseTab>
              </BaseTabs>

            </v-form>

          </v-col>
        
      </v-row>
  </v-container>  
</template> 






<script>
import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
import HRPhoto from '@/components/part/10/controls/hr_photo.vue';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
 import listToTree from "list-to-tree-lite";


  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-photo' :HRPhoto ,
    },

    data: () => ({
        companyList:[],
        data: null,
        actionProcess: null,
        formIsValid: false,

        companymasterList: [],
        nationList:[],
        active: [],
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight / 2 },
     
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.initOject();
      this.createHeader();

    },
    mounted() {
        this.getCompanyList();
    },

   
    methods: {
      
        async prepareCommonData(){
        
            let parentCodes = [
                "HR0009"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );

            this.nationList = listCommonCode[0];
        },

        async createHeader(){

            await this.prepareCommonData();

            //get company list
            this.getListCompany();
        },
        async getCompanyList() {
            const dso = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.companymasterList = result;
            } else {
                this.companymasterList = []
            }
        },
        async getListCompany() {
             const dso = {
                type: 'grid',
                selpro: 'VS_sel_1110010_list_comp',
                para: null,
            }

            const result = await this._dsoCall(dso, 'select', false)
            if(result) {
                const filteredMenu = listToTree(result, { idKey: 'PK', parentKey: 'P_PK', childrenKey: 'childMenu' })
                this.companyList = filteredMenu;
            } 
        },

        initOject(){
            this.params = [ 
                "_rowstatus", 'PK', 'COMPANY_ID', 'NAME', 'FNAME', 'LNAME', 'SHORT_NAME', 'ADDRESS', 'REPRESENTATIVE'
                , 'BUSINESS_SECTOR', 'COMPANY_SIZE', 'TEL', 'WEBSITE', 'EMAIL', 'FAX', 'TAX_CODE', 'NATION', 'PHOTO_PK', 'REMARK','TCO_COMPANY_PK'
            ] ;

            this.data = this._initObject(this.params);
        },

        async getSelectedCompany(){

            if (this.active.length) {
                this.data.PK =  this.active[0].PK ;
            } 
            

             const dso = {
                type: 'control',
                selpro: 'vs_sel_1110010_company',
                para: [this.data.PK],
            }

            const result = await this._dsoCall(dso, 'select', false)
            if(result) {
                this.data = result;
                console.log(result);
            } else {
                this.showNotification("danger", this.$t("error_occurs"), '');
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
        },

        async onSave(){
            if(this.$refs.entryForm.validate()) {
                this.formIsValid = true;

                if(this.data._rowstatus !=='i' && this.data._rowstatus !=='d'){
                    this.data._rowstatus = 'u';
                }

                const dso = {
                    type: 'control',
                    selpro: 'vs_sel_1110010_company',
                    updpro: 'vs_upd_1110010_company',
                    para: [this.data.PK],
                    elname: this.params,
                    data: this.data,

                }
 
                let savedPhoto = await this.$refs.photo.Save();

                const result = await this._dsoCall(dso, 'update', true)
                if(result) {
                    this.data = result;
                    this.getListCompany();
                } else {
                    this.showNotification("danger", this.$t("error_occurs"), '');
                }

            } else {
                this.formIsValid = false;
                this.showNotification("danger", this.$t("please_input_data"), '');
            }
        }

    } 


  }
</script>
