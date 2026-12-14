window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="scratch">
  <variables>
    <variable type="other" id="var_1">數學</variable>
    <variable type="other" id="var_2">自然</variable>
    <variable type="other" id="var_3">科技</variable>
    <variable type="other" id="var_4">總分</variable>
  </variables>
  <block type="javascript_start_scratch" id="blk_start" x="30" y="30">
    <next>
      <block type="javascript_data_input_scratch" id="blk_input1">
        <value name="TEXT">
          <shadow type="text_noquotes" id="shd2">
            <field name="TEXT"></field>
          </shadow>
        </value>
        <next>
          <block type="variables_set_other" id="blk_set4">
            <field name="VAR" id="var_1" variabletype="other">數學</field>
            <value name="VALUE">
              <shadow type="text_noquotes" id="shd5">
                <field name="TEXT">0</field>
              </shadow>
              <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
            </value>
            <next>
              <block type="javascript_data_input_scratch" id="blk_input6">
                <value name="TEXT">
                  <shadow type="text_noquotes" id="shd7">
                    <field name="TEXT"></field>
                  </shadow>
                </value>
                <next>
                  <block type="variables_set_other" id="blk_set9">
                    <field name="VAR" id="var_2" variabletype="other">自然</field>
                    <value name="VALUE">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT">0</field>
                      </shadow>
                      <block type="javascript_data_input_get_scratch" id="blk_answer8"></block>
                    </value>
                    <next>
                      <block type="javascript_data_input_scratch" id="blk_input11">
                        <value name="TEXT">
                          <shadow type="text_noquotes" id="shd12">
                            <field name="TEXT"></field>
                          </shadow>
                        </value>
                        <next>
                          <block type="variables_set_other" id="blk_set14">
                            <field name="VAR" id="var_3" variabletype="other">科技</field>
                            <value name="VALUE">
                              <shadow type="text_noquotes" id="shd15">
                                <field name="TEXT">0</field>
                              </shadow>
                              <block type="javascript_data_input_get_scratch" id="blk_answer13"></block>
                            </value>
                            <next>
                              <block type="variables_set_other" id="blk_set16">
                                <field name="VAR" id="var_4" variabletype="other">總分</field>
                                <value name="VALUE">
                                  <shadow type="text_noquotes" id="shd17">
                                    <field name="TEXT">0</field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith18">
                                    <field name="OP">ADD</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd19">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="math_arithmetic" id="blk_arith20">
                                        <field name="OP">ADD</field>
                                        <value name="A">
                                          <shadow type="math_number" id="shd21">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get22">
                                            <field name="VAR" id="var_1" variabletype="other">數學</field>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <shadow type="math_number" id="shd23">
                                            <field name="NUM">0</field>
                                          </shadow>
                                          <block type="variables_get_other" id="blk_get24">
                                            <field name="VAR" id="var_2" variabletype="other">自然</field>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd25">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get26">
                                        <field name="VAR" id="var_3" variabletype="other">科技</field>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <next>
                                  <block type="javascript_data_output_scratch" id="blk_output27">
                                    <value name="TEXT">
                                      <shadow type="text_noquotes" id="shd28">
                                        <field name="TEXT"></field>
                                      </shadow>
                                      <block type="variables_get_other" id="blk_get29">
                                        <field name="VAR" id="var_4" variabletype="other">總分</field>
                                      </block>
                                    </value>
                                    <next>
                                      <block type="controls_if_2_scratch" id="blk_if30">
                                        <value name="condition">
                                          <block type="logic_operation" id="blk_logic31">
                                            <field name="OP">AND</field>
                                            <value name="A">
                                              <block type="logic_operation" id="blk_logic32">
                                                <field name="OP">AND</field>
                                                <value name="A">
                                                  <block type="logic_compare" id="blk_cmp33">
                                                    <field name="OP">GTE</field>
                                                    <value name="A">
                                                      <shadow type="text_noquotes" id="shd34">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get35">
                                                        <field name="VAR" id="var_1" variabletype="other">數學</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="text_noquotes" id="shd36">
                                                        <field name="TEXT">60</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="logic_compare" id="blk_cmp37">
                                                    <field name="OP">GTE</field>
                                                    <value name="A">
                                                      <shadow type="text_noquotes" id="shd38">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get39">
                                                        <field name="VAR" id="var_2" variabletype="other">自然</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="text_noquotes" id="shd40">
                                                        <field name="TEXT">60</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="logic_operation" id="blk_logic41">
                                                <field name="OP">AND</field>
                                                <value name="A">
                                                  <block type="logic_compare" id="blk_cmp42">
                                                    <field name="OP">GTE</field>
                                                    <value name="A">
                                                      <shadow type="text_noquotes" id="shd43">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get44">
                                                        <field name="VAR" id="var_3" variabletype="other">科技</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="text_noquotes" id="shd45">
                                                        <field name="TEXT">60</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="logic_compare" id="blk_cmp46">
                                                    <field name="OP">GTE</field>
                                                    <value name="A">
                                                      <shadow type="text_noquotes" id="shd47">
                                                        <field name="TEXT">0</field>
                                                      </shadow>
                                                      <block type="variables_get_other" id="blk_get48">
                                                        <field name="VAR" id="var_4" variabletype="other">總分</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <shadow type="text_noquotes" id="shd49">
                                                        <field name="TEXT">210</field>
                                                      </shadow>
                                                    </value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <statement name="statement_if">
                                          <block type="javascript_data_output_scratch" id="blk_output50">
                                            <value name="TEXT">
                                              <shadow type="text_noquotes" id="shd51">
                                                <field name="TEXT">一般錄取</field>
                                              </shadow>
                                            </value>
                                          </block>
                                        </statement>
                                        <statement name="statement_else">
                                          <block type="controls_if_2_scratch" id="blk_if52">
                                            <value name="condition">
                                              <block type="logic_operation" id="blk_logic53">
                                                <field name="OP">AND</field>
                                                <value name="A">
                                                  <block type="logic_operation" id="blk_logic54">
                                                    <field name="OP">OR</field>
                                                    <value name="A">
                                                      <block type="logic_operation" id="blk_logic55">
                                                        <field name="OP">OR</field>
                                                        <value name="A">
                                                          <block type="logic_compare" id="blk_cmp56">
                                                            <field name="OP">EQ</field>
                                                            <value name="A">
                                                              <shadow type="text_noquotes" id="shd57">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get58">
                                                                <field name="VAR" id="var_1" variabletype="other">數學</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="text_noquotes" id="shd59">
                                                                <field name="TEXT">100</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <block type="logic_compare" id="blk_cmp60">
                                                            <field name="OP">EQ</field>
                                                            <value name="A">
                                                              <shadow type="text_noquotes" id="shd61">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get62">
                                                                <field name="VAR" id="var_2" variabletype="other">自然</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="text_noquotes" id="shd63">
                                                                <field name="TEXT">100</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="logic_compare" id="blk_cmp64">
                                                        <field name="OP">EQ</field>
                                                        <value name="A">
                                                          <shadow type="text_noquotes" id="shd65">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get66">
                                                            <field name="VAR" id="var_3" variabletype="other">科技</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="text_noquotes" id="shd67">
                                                            <field name="TEXT">100</field>
                                                          </shadow>
                                                        </value>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="logic_operation" id="blk_logic68">
                                                    <field name="OP">AND</field>
                                                    <value name="A">
                                                      <block type="logic_operation" id="blk_logic69">
                                                        <field name="OP">AND</field>
                                                        <value name="A">
                                                          <block type="logic_compare" id="blk_cmp70">
                                                            <field name="OP">GTE</field>
                                                            <value name="A">
                                                              <shadow type="text_noquotes" id="shd71">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get72">
                                                                <field name="VAR" id="var_1" variabletype="other">數學</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="text_noquotes" id="shd73">
                                                                <field name="TEXT">50</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <block type="logic_compare" id="blk_cmp74">
                                                            <field name="OP">GTE</field>
                                                            <value name="A">
                                                              <shadow type="text_noquotes" id="shd75">
                                                                <field name="TEXT">0</field>
                                                              </shadow>
                                                              <block type="variables_get_other" id="blk_get76">
                                                                <field name="VAR" id="var_2" variabletype="other">自然</field>
                                                              </block>
                                                            </value>
                                                            <value name="B">
                                                              <shadow type="text_noquotes" id="shd77">
                                                                <field name="TEXT">50</field>
                                                              </shadow>
                                                            </value>
                                                          </block>
                                                        </value>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="logic_compare" id="blk_cmp78">
                                                        <field name="OP">GTE</field>
                                                        <value name="A">
                                                          <shadow type="text_noquotes" id="shd79">
                                                            <field name="TEXT">0</field>
                                                          </shadow>
                                                          <block type="variables_get_other" id="blk_get80">
                                                            <field name="VAR" id="var_3" variabletype="other">科技</field>
                                                          </block>
                                                        </value>
                                                        <value name="B">
                                                          <shadow type="text_noquotes" id="shd81">
                                                            <field name="TEXT">50</field>
                                                          </shadow>
                                                        </value>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <statement name="statement_if">
                                              <block type="javascript_data_output_scratch" id="blk_output82">
                                                <value name="TEXT">
                                                  <shadow type="text_noquotes" id="shd83">
                                                    <field name="TEXT">特殊錄取</field>
                                                  </shadow>
                                                </value>
                                              </block>
                                            </statement>
                                            <statement name="statement_else">
                                              <block type="javascript_data_output_scratch" id="blk_output84">
                                                <value name="TEXT">
                                                  <shadow type="text_noquotes" id="shd85">
                                                    <field name="TEXT">不錄取</field>
                                                  </shadow>
                                                </value>
                                              </block>
                                            </statement>
                                          </block>
                                        </statement>
                                      </block>
                                    </next>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
