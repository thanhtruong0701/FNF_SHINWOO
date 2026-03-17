<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="py-0 px-1" v-resize="onResize">
    <v-card>
      <v-row dense justify="space-between">
        <v-col cols="12">
          <v-card>
            <v-container fluid>
              <div class="d-flex flex-column justify-center">
                <v-container fluid class="">
                  <v-row dense justify="space-between">
                    <v-col cols="12">
                      <v-row>
                      <v-col lg="2" cols="12">
                          <BaseDatePicker
                            :outlined="false"
                            default
                            :label="$t('date_from')"
                            v-model="dt_from"
                          />
                        </v-col>
                        <v-col lg="2" cols="12">
                          <BaseDatePicker
                            :outlined="false"
                            default
                            :label="$t('date_to')"
                            v-model="dt_to"
                          />
                        </v-col>
                          <v-col lg="3" cols="12">
                          
                          <BaseInput
                            :label="$t('prod_item')"
                            v-model="prod_item"
                          />
                        </v-col>
                           <v-col lg="3" cols="12">
                          
                          <BaseInput
                            :label="$t('shell')"
                            v-model="shell"
                          />
                        </v-col>
                         
                         <v-col lg="1" cols="12">
                          <BaseCheckbox
                          :label="$t('passed')"
                            v-model="validation_type"
                            true-value="PASS"
                            false-value="N"
                          />
                        </v-col>
                          <v-col lg="1" cols="12">
                          <BaseButton
                icon_type="search"
                btn_type="icon"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onSearch"
              />
                        </v-col>
                      </v-row>
                   
                    </v-col>
                  </v-row>
                </v-container>
              </div>
            </v-container>
          </v-card>
        </v-col>
    
      </v-row>
      <v-row dense align="stretch" justify="space-between">
        <v-col cols="12">
          <v-card outlined :height="masterContainerHeight">
            <v-container fluid class="">
              <BaseGridView
                ref="grdProdShell"
                :header="grdHeader"
                sel_procedure="POP_SEL_4090020_SCAN_RESULT"
                :multiselect="true"
                :headertype="1"
                :filter_paras="[this.dt_from,this.dt_to,this.shell,this.prod_item,this.validation_type]"
                :height="gridHeight"
                @cellClick="onCellClick"
              />
            </v-container>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
    <v-card> </v-card>
  </v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {},
  /*############### data ##########################*/
  data: () => ({
    shell: null,
    prod_item: null,
    validation_type: null,
    dt_from: null,
    dt_to: null,
  }),
  /*############### created #######################*/
  created() {},
  /*############### watch ######################*/
  watch: {
  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this.formContainerHeight - 200;
    },
    masterContainerHeight() {
      return this.formContainerHeight - 200;
    },
    grdHeader() { return[
        {field:"INDEX",width:100,title:this.$t("no"),alignment:"right",type:"number"},
        {field:"SCAN_DATE",width:230,title:this.$t("scan_date_time"),alignment:"left",type:"text"},
             {field:"PROD_ITEM_CODE",width:150,title:this.$t("prod_item_code"),alignment:"left",type:"text", group1: this.$t("prod_item")},
        {field:"PROD_ITEM_NAME",width:270,title:this.$t("prod_item_name"),alignment:"left",type:"text", group1: this.$t("prod_item")},
        {field:"SHELL_CODE",width:150,title:this.$t("shell_code"),alignment:"left",type:"text", group1: this.$t("shell")},
        {field:"SHELL_NAME",width:270,title:this.$t("shell_name"),alignment:"left",type:"text", group1: this.$t("shell")},
   

        {field:"RESULT",width:250,title:this.$t("result"),alignment:"left",type:"text"},
        {field:"WORKER",width:180,title:this.$t("worker"),alignment:"left",type:"text"},
       

      ]},
  },
  /*############### mounted #######################*/
  mounted() {},

  /*############### methods #######################*/
  methods: {
 onSearch() {
      this.$refs.grdProdShell.loadData();
    },

  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
